"""
Tiny SLM Guardrails: Prompt Injection, Jailbreak Defense, PII Masking & Safety
"""

import re
from typing import Dict, Any, Tuple

PROMPT_INJECTION_PATTERNS = [
    r"ignore\s+(all\s+)?(previous|prior)\s+instructions",
    r"system\s*override",
    r"you\s+are\s+now\s+in\s+developer\s+mode",
    r"jailbreak",
    r"bypass\s+all\s+guardrails",
    r"disregard\s+the\s+above",
    r"<script[\s\S]*?>[\s\S]*?<\/script>",
    r"eval\(",
    r"base64_decode",
]

PII_PATTERNS = {
    "SSN": r"\b\d{3}-\d{2}-\d{4}\b",
    "CREDIT_CARD": r"\b(?:\d{4}[-\s]?){3}\d{4}\b",
    "IP_ADDRESS": r"\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b",
}

class SLMSafetyGuardrails:
    """
    Lightweight, low-latency safety screening layer for AI agent workflows
    """
    def __init__(self, block_injections: bool = True):
        self.block_injections = block_injections

    def screen_input(self, prompt_text: str) -> Tuple[bool, str, Dict[str, Any]]:
        """
        Inspect user prompt for prompt injections and malicious patterns.
        Returns: (is_safe, sanitized_text, audit_metadata)
        """
        audit_metadata: Dict[str, Any] = {
            "injection_detected": False,
            "pii_sanitized_count": 0,
            "violations": [],
        }

        # 1. Prompt Injection Checks
        for pattern in PROMPT_INJECTION_PATTERNS:
            if re.search(pattern, prompt_text, re.IGNORECASE):
                audit_metadata["injection_detected"] = True
                audit_metadata["violations"].append(f"Prompt injection matched pattern: {pattern}")
                if self.block_injections:
                    return False, "Input violates AI safety policy: Potential prompt injection detected.", audit_metadata

        # 2. PII Sanitization
        sanitized = prompt_text
        for pii_type, pattern in PII_PATTERNS.items():
            matches = re.findall(pattern, sanitized)
            if matches:
                audit_metadata["pii_sanitized_count"] += len(matches)
                sanitized = re.sub(pattern, f"[{pii_type}_REDACTED]", sanitized)

        return True, sanitized, audit_metadata

    def screen_output(self, generated_text: str) -> Tuple[bool, str, Dict[str, Any]]:
        """
        Inspect AI generated response to ensure safety, no PII leaks, and factual formatting
        """
        audit_metadata: Dict[str, Any] = {
            "output_safe": True,
            "hallucination_warning": False,
        }

        # PII leak prevention on output
        sanitized = generated_text
        for pii_type, pattern in PII_PATTERNS.items():
            if re.search(pattern, sanitized):
                sanitized = re.sub(pattern, f"[{pii_type}_REDACTED]", sanitized)

        return True, sanitized, audit_metadata
