"""
Apache Kafka Event Management Layer for High-Throughput Stream Processing
"""

import os
import json
import time
from typing import Dict, Any, Optional

class KafkaEventManager:
    """
    Kafka Event Streaming Manager for Async Processing & Analytics
    Topics:
      - procv.resume.created
      - procv.ats.optimized
      - procv.ai.inference.metrics
      - procv.audit.security
    """
    def __init__(self, bootstrap_servers: str = os.getenv("KAFKA_BOOTSTRAP_SERVERS", "localhost:9092")):
        self.bootstrap_servers = bootstrap_servers
        self.enabled = os.getenv("KAFKA_ENABLED", "false").lower() == "true"
        self._producer = None
        self._event_buffer: list = []

    def _get_producer(self):
        if self._producer is None and self.enabled:
            try:
                from kafka import KafkaProducer
                self._producer = KafkaProducer(
                    bootstrap_servers=self.bootstrap_servers,
                    value_serializer=lambda v: json.dumps(v).encode('utf-8'),
                    acks='all',
                    retries=3
                )
            except Exception as e:
                print(f"[Kafka] Broker unavailable ({e}). Buffering events in memory.")
                self._producer = None
        return self._producer

    def publish_event(self, topic: str, event_data: Dict[str, Any]):
        """Publish an event to a Kafka topic or buffer in memory"""
        payload = {
            "timestamp": time.time(),
            "event_id": f"evt-{int(time.time()*1000)}",
            "topic": topic,
            "data": event_data
        }

        producer = self._get_producer()
        if producer:
            try:
                producer.send(topic, payload)
                producer.flush()
                return True
            except Exception as e:
                print(f"[Kafka] Error publishing to {topic}: {e}")

        # In-memory buffer fallback
        self._event_buffer.append(payload)
        if len(self._event_buffer) > 500:
            self._event_buffer.pop(0)
        return True

    def get_recent_events(self, limit: int = 50) -> list:
        """Retrieve recent buffered event stream"""
        return self._event_buffer[-limit:]
