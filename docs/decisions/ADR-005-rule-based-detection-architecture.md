# ADR-005: Modular Rule-Based Threat Detection Engine

## Status
Accepted

## Date
2026-08-08

## Context
Security monitoring platforms require deterministic rules to detect known attack vectors (brute force attacks, credential spraying, privilege escalation, suspicious IP bursts). Detection outputs must provide evidence explanations rather than opaque binary verdicts.

## Decision
Design a modular detection engine where every detection rule inherits from a base `DetectionRule` interface:
- Each rule implements an `evaluate(event, context)` method.
- Rules return a structured `DetectionResult` containing score, confidence, severity, human-readable rationale, and structured evidence metrics.
- Rule configurations (thresholds, window sizes, enabled state) are stored in PostgreSQL and loaded dynamically.

## Alternatives Considered
1. **Hardcoded Monolithic Logic**: Writing detection checks in API route handlers. Rejected because it violates modularity and makes unit testing difficult.
2. **Third-Party Rule Engines (e.g. Sigma / YARA interpreters)**: Powerful but adds heavy external abstraction complexity for a custom security platform core.

## Consequences
- **Positive**: High testability per rule, transparent evidence reporting, straightforward addition of custom rules.
- **Negative**: Requires maintaining window aggregation state (e.g., event counts over 5 minutes) via Redis/SQL queries.
