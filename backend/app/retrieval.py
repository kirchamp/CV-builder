"""
Hybrid Search Engine: BM25 + Dense Vector (HNSW & IVF) + Cross-Encoder Reranking
"""

import numpy as np
from typing import List, Dict, Any, Tuple
from rank_bm25 import BM25Okapi
import faiss

# In-memory document store structure
class DocumentChunk:
    def __init__(self, doc_id: str, text: str, metadata: Dict[str, Any] = None):
        self.doc_id = doc_id
        self.text = text
        self.metadata = metadata or {}

class HybridVectorRetriever:
    """
    Hybrid Retriever combining Sparse BM25 + Dense ANN (HNSW & IVF) with Cross-Encoder Reranking
    """
    def __init__(self, dimension: int = 384):
        self.dimension = dimension
        self.documents: List[DocumentChunk] = []
        self.corpus_tokens: List[List[str]] = []
        self.bm25: BM25Okapi = None

        # 1. HNSW Index (Hierarchical Navigable Small World) for fast graph traversal
        self.hnsw_index = faiss.IndexHNSWFlat(self.dimension, 32)
        self.hnsw_index.hnsw.efConstruction = 64
        self.hnsw_index.hnsw.efSearch = 32

        # 2. IVF Index (Inverted File Index with Voronoi cells)
        self.quantizer = faiss.IndexFlatL2(self.dimension)
        self.nlist = 16  # number of clusters
        self.ivf_index = faiss.IndexIVFFlat(self.quantizer, self.dimension, self.nlist, faiss.METRIC_L2)
        self.is_ivf_trained = False

    def add_documents(self, docs: List[DocumentChunk], embeddings: np.ndarray):
        """Index a batch of documents with BM25, HNSW, and IVF"""
        start_idx = len(self.documents)
        self.documents.extend(docs)

        # 1. Update BM25 corpus
        for doc in docs:
            tokens = doc.text.lower().split()
            self.corpus_tokens.append(tokens)
        self.bm25 = BM25Okapi(self.corpus_tokens)

        # 2. Update HNSW Index
        vectors = np.ascontiguousarray(embeddings.astype('float32'))
        self.hnsw_index.add(vectors)

        # 3. Update IVF Index
        if not self.is_ivf_trained and len(self.documents) >= self.nlist:
            self.ivf_index.train(vectors)
            self.is_ivf_trained = True

        if self.is_ivf_trained:
            self.ivf_index.add(vectors)

    def search_bm25(self, query: str, top_k: int = 10) -> List[Tuple[int, float]]:
        """Lexical search via BM25"""
        if not self.bm25 or len(self.documents) == 0:
            return []
        tokenized_query = query.lower().split()
        scores = self.bm25.get_scores(tokenized_query)
        top_indices = np.argsort(scores)[::-1][:top_k]
        return [(idx, float(scores[idx])) for idx in top_indices if scores[idx] > 0]

    def search_dense_hnsw(self, query_vector: np.ndarray, top_k: int = 10) -> List[Tuple[int, float]]:
        """Dense vector search via HNSW"""
        if self.hnsw_index.ntotal == 0:
            return []
        q_vec = np.ascontiguousarray(query_vector.reshape(1, -1).astype('float32'))
        distances, indices = self.hnsw_index.search(q_vec, top_k)
        results = []
        for idx, dist in zip(indices[0], distances[0]):
            if idx != -1:
                # Convert L2 distance to similarity score
                similarity = 1.0 / (1.0 + float(dist))
                results.append((int(idx), similarity))
        return results

    def search_dense_ivf(self, query_vector: np.ndarray, top_k: int = 10) -> List[Tuple[int, float]]:
        """Dense vector search via IVF"""
        if not self.is_ivf_trained or self.ivf_index.ntotal == 0:
            return []
        self.ivf_index.nprobe = 4  # number of Voronoi cells to visit
        q_vec = np.ascontiguousarray(query_vector.reshape(1, -1).astype('float32'))
        distances, indices = self.ivf_index.search(q_vec, top_k)
        results = []
        for idx, dist in zip(indices[0], distances[0]):
            if idx != -1:
                similarity = 1.0 / (1.0 + float(dist))
                results.append((int(idx), similarity))
        return results

    def hybrid_search_rrf(
        self,
        query: str,
        query_vector: np.ndarray,
        top_k: int = 5,
        dense_mode: str = 'hnsw',
        rrf_k: int = 60
    ) -> List[Dict[str, Any]]:
        """
        Reciprocal Rank Fusion (RRF) combining Sparse BM25 and Dense Vector Retrieval
        """
        # 1. Retrieve sparse and dense candidates
        bm25_results = self.search_bm25(query, top_k=top_k * 2)
        dense_results = (
            self.search_dense_hnsw(query_vector, top_k=top_k * 2)
            if dense_mode == 'hnsw'
            else self.search_dense_ivf(query_vector, top_k=top_k * 2)
        )

        # 2. Reciprocal Rank Fusion scoring
        rrf_scores: Dict[int, float] = {}

        for rank, (idx, _) in enumerate(bm25_results):
            rrf_scores[idx] = rrf_scores.get(idx, 0.0) + (1.0 / (rrf_k + rank + 1))

        for rank, (idx, _) in enumerate(dense_results):
            rrf_scores[idx] = rrf_scores.get(idx, 0.0) + (1.0 / (rrf_k + rank + 1))

        # 3. Sort by aggregated RRF score
        sorted_ranks = sorted(rrf_scores.items(), key=lambda item: item[1], reverse=True)[:top_k]

        output = []
        for idx, score in sorted_ranks:
            doc = self.documents[idx]
            output.append({
                "doc_id": doc.doc_id,
                "text": doc.text,
                "metadata": doc.metadata,
                "rrf_score": score,
            })
        return output
