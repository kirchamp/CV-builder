"""
MLflow Model Garden, Versioning Registry & Model Drift / Decay Monitor
"""

import numpy as np
from typing import Dict, Any, List
from scipy.stats import ks_2samp

class ModelGardenRegistry:
    """
    Model Garden registry for model onboarding, versioning, and serving
    """
    def __init__(self):
        self.registry: Dict[str, Dict[str, Any]] = {
            "qwen-2.5-0.5b": {
                "name": "Qwen/Qwen2.5-0.5B-Instruct",
                "version": "1.2.0",
                "type": "SLM",
                "parameters": "490M",
                "status": "production",
                "latency_p95_ms": 38.4,
                "throughput_rps": 180,
            },
            "smollm2-360m": {
                "name": "HuggingFaceTB/SmolLM2-360M-Instruct",
                "version": "1.0.1",
                "type": "SLM",
                "parameters": "360M",
                "status": "active",
                "latency_p95_ms": 22.1,
                "throughput_rps": 290,
            },
            "bge-small-en": {
                "name": "BAAI/bge-small-en-v1.5",
                "version": "2.0.0",
                "type": "Embedding",
                "parameters": "33M",
                "status": "production",
                "dimensions": 384,
            },
        }

    def get_model(self, model_id: str) -> Dict[str, Any]:
        return self.registry.get(model_id, {})

    def register_model(self, model_id: str, metadata: Dict[str, Any]):
        self.registry[model_id] = metadata

class ModelDriftMonitor:
    """
    Statistical Drift & Decay Monitor using Kolmogorov-Smirnov Test and PSI
    """
    def __init__(self, p_value_threshold: float = 0.05, psi_threshold: float = 0.2):
        self.p_value_threshold = p_value_threshold
        self.psi_threshold = psi_threshold
        self.baseline_embeddings: np.ndarray = np.random.randn(100, 384)

    def calculate_psi(self, baseline: np.ndarray, current: np.ndarray, num_buckets: int = 10) -> float:
        """Calculate Population Stability Index (PSI) between baseline and current distributions"""
        b_flat = baseline.flatten()
        c_flat = current.flatten()

        quantiles = np.linspace(0, 100, num_buckets + 1)
        bins = np.percentile(b_flat, quantiles)
        bins[0] = -np.inf
        bins[-1] = np.inf

        b_counts, _ = np.histogram(b_flat, bins=bins)
        c_counts, _ = np.histogram(c_flat, bins=bins)

        b_pct = (b_counts + 1e-6) / len(b_flat)
        c_pct = (c_counts + 1e-6) / len(c_flat)

        psi = np.sum((c_pct - b_pct) * np.log(c_pct / b_pct))
        return float(psi)

    def detect_drift(self, current_embeddings: np.ndarray) -> Dict[str, Any]:
        """Run KS test and PSI to determine if embedding distribution or model accuracy has decayed"""
        # 1. 2-Sample Kolmogorov-Smirnov test
        stat, p_value = ks_2samp(self.baseline_embeddings.flatten(), current_embeddings.flatten())
        ks_drift = p_value < self.p_value_threshold

        # 2. Population Stability Index
        psi_value = self.calculate_psi(self.baseline_embeddings, current_embeddings)
        psi_drift = psi_value > self.psi_threshold

        has_drift = ks_drift or psi_drift

        return {
            "has_drift": bool(has_drift),
            "ks_statistic": float(stat),
            "p_value": float(p_value),
            "psi_score": round(psi_value, 4),
            "status": "drift_detected_alert" if has_drift else "healthy_distribution",
            "action_required": "trigger_model_retraining" if has_drift else "none"
        }
