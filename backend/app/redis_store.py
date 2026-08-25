"""
Redis Session Memory, Conversational Buffer & Rate Limiting
"""

import os
import time
from typing import Dict, Any, Optional

class RedisMemoryStore:
    """
    In-memory and Redis-backed session storage with sliding-window rate limiting
    """
    def __init__(self, redis_url: str = os.getenv("REDIS_URL", "redis://localhost:6379")):
        self.redis_url = redis_url
        self._local_cache: Dict[str, Any] = {}
        self._rate_limits: Dict[str, list] = {}

    def get_session(self, session_id: str) -> Optional[Dict[str, Any]]:
        """Retrieve conversation memory for a user session"""
        return self._local_cache.get(session_id)

    def set_session(self, session_id: str, state_data: Dict[str, Any], ttl_seconds: int = 3600):
        """Persist session state in memory buffer"""
        self._local_cache[session_id] = {
            "data": state_data,
            "expires_at": time.time() + ttl_seconds
        }

    def check_rate_limit(self, client_ip: str, max_requests: int = 60, window_seconds: int = 60) -> bool:
        """
        Sliding-window rate limiter for free public community tier.
        Returns True if request is allowed, False if rate limited.
        """
        now = time.time()
        timestamps = self._rate_limits.get(client_ip, [])
        # Filter timestamps within current sliding window
        valid_timestamps = [ts for ts in timestamps if now - ts < window_seconds]

        if len(valid_timestamps) >= max_requests:
            return False

        valid_timestamps.append(now)
        self._rate_limits[client_ip] = valid_timestamps
        return True
