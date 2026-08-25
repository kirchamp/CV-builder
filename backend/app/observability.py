"""
LangSmith Tracing & OpenTelemetry Prometheus Observability Instrumentation
"""

import os
from typing import Dict, Any
from prometheus_client import Counter, Histogram, generate_latest, CONTENT_TYPE_LATEST

# Prometheus Metrics
INFERENCE_REQUESTS = Counter(
    'procv_inference_requests_total',
    'Total AI Gateway and LangGraph optimization requests',
    ['endpoint', 'status']
)

INFERENCE_LATENCY = Histogram(
    'procv_inference_latency_seconds',
    'Latency of AI inferences in seconds',
    ['model'],
    buckets=[0.01, 0.05, 0.1, 0.25, 0.5, 1.0, 2.5, 5.0]
)

GUARDRAIL_VIOLATIONS = Counter(
    'procv_guardrail_violations_total',
    'Total prompt injection and PII violations blocked',
    ['violation_type']
)

def setup_langsmith_tracing():
    """Configure LangSmith tracing environment for multi-agent execution"""
    os.environ["LANGCHAIN_TRACING_V2"] = os.getenv("LANGCHAIN_TRACING_V2", "true")
    os.environ["LANGCHAIN_PROJECT"] = os.getenv("LANGCHAIN_PROJECT", "procv-community-ai")
    os.environ["LANGCHAIN_ENDPOINT"] = os.getenv("LANGCHAIN_ENDPOINT", "https://api.smith.langchain.com")

def get_prometheus_metrics() -> tuple[bytes, str]:
    """Export Prometheus scrape metrics"""
    return generate_latest(), CONTENT_TYPE_LATEST
