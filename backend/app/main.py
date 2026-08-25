"""
FastAPI AI Gateway & Agentic Microservice Entrypoint with Kafka Event Streaming
"""

from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, List, Optional
import time

from .graph import ResumeAgentPipeline
from .inference import TinyEmbeddingEngine
from .eval import RagasEvaluationEngine
from .mlflow_garden import ModelGardenRegistry, ModelDriftMonitor
from .observability import setup_langsmith_tracing, get_prometheus_metrics, INFERENCE_REQUESTS, INFERENCE_LATENCY
from .redis_store import RedisMemoryStore
from .kafka_events import KafkaEventManager

# Initialize components
setup_langsmith_tracing()
app = FastAPI(
    title="ProCV Open-Source AI Gateway & LangGraph Agent Platform",
    version="1.0.0",
    description="Community free tier backend for ATS resume optimization, hybrid vector search, and Kafka event streaming."
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

pipeline = ResumeAgentPipeline()
embedding_engine = TinyEmbeddingEngine()
ragas_evaluator = RagasEvaluationEngine()
model_garden = ModelGardenRegistry()
drift_monitor = ModelDriftMonitor()
redis_store = RedisMemoryStore()
kafka_events = KafkaEventManager()

# Request Models
class OptimizeRequest(BaseModel):
    resume: Dict[str, Any]
    target_job_description: Optional[str] = ""
    session_id: Optional[str] = "anonymous"

class HybridSearchRequest(BaseModel):
    query: str
    top_k: Optional[int] = 5
    dense_mode: Optional[str] = "hnsw"

class EvalRequest(BaseModel):
    query: str
    contexts: List[str]
    generated_output: str

@app.get("/healthz")
def health_check():
    """Liveness probe for Kubernetes and Istio"""
    return {"status": "healthy", "service": "procv-ai-gateway", "version": "1.0.0"}

@app.get("/metrics")
def metrics():
    """Prometheus telemetry endpoint"""
    data, content_type = get_prometheus_metrics()
    return Response(content=data, media_type=content_type)

@app.post("/api/v1/optimize")
async def optimize_resume(req: OptimizeRequest, request: Request):
    """
    Execute full LangGraph agent workflow: Guardrails -> Hybrid Search -> SLM Rewrite -> ATS Scoring
    """
    client_ip = request.client.host if request.client else "127.0.0.1"
    if not redis_store.check_rate_limit(client_ip):
        raise HTTPException(status_code=429, detail="Rate limit exceeded on free public community tier. Please wait 60 seconds.")

    start_time = time.time()
    try:
        result = await pipeline.run(req.resume, req.target_job_description)
        duration = time.time() - start_time

        INFERENCE_REQUESTS.labels(endpoint="optimize", status="success").inc()
        INFERENCE_LATENCY.labels(model="qwen-2.5-0.5b").observe(duration)

        # Record session state and stream Kafka event
        redis_store.set_session(req.session_id, result)
        kafka_events.publish_event("procv.ats.optimized", {
            "session_id": req.session_id,
            "ats_score": result.get("ats_score"),
            "latency_ms": round(duration * 1000, 2)
        })

        return {"status": "success", "result": result, "latency_seconds": round(duration, 3)}
    except Exception as e:
        INFERENCE_REQUESTS.labels(endpoint="optimize", status="error").inc()
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/hybrid-search")
async def hybrid_search(req: HybridSearchRequest):
    """
    Execute BM25 + Dense ANN Vector Search with Reciprocal Rank Fusion
    """
    q_vec = embedding_engine.encode([req.query])[0]
    results = pipeline.retriever.hybrid_search_rrf(
        query=req.query,
        query_vector=q_vec,
        top_k=req.top_k,
        dense_mode=req.dense_mode
    )
    return {"query": req.query, "results": results}

@app.post("/api/v1/rag-eval")
def evaluate_rag(req: EvalRequest):
    """
    Compute Ragas metrics (Faithfulness, Answer Relevance, Context Precision)
    """
    eval_result = ragas_evaluator.evaluate_generation(
        query=req.query,
        contexts=req.contexts,
        generated_output=req.generated_output
    )
    return {"evaluation": eval_result}

@app.get("/api/v1/model-garden")
def get_model_garden():
    """
    Inspect Model Garden registry and statistical drift status
    """
    dummy_current = embedding_engine.encode(["software engineer typescript python cloud"])
    drift_status = drift_monitor.detect_drift(dummy_current)

    return {
        "models": model_garden.registry,
        "drift_monitoring": drift_status
    }

@app.get("/api/v1/events")
def get_events():
    """
    Inspect recent Kafka streaming events
    """
    return {"events": kafka_events.get_recent_events(limit=20)}
