# ADR-007: Synchronous vs Background Detection Processing

## Status
Accepted

## Date
2026-08-08

## Context
When security events are ingested into CyberSentinel, the system must validate, normalize, persist, evaluate rules, run ML inference, and generate alerts. We must decide whether to run detection synchronously in-flight during API request handling or asynchronously via background workers (e.g. Redis + Celery / ARQ).

## Decision
Adopt **Synchronous Processing** for initial implementation phases:
- Ingestion endpoints (`POST /api/v1/events`) validate, normalize, save, run rule evaluation, and calculate risk scores inline before returning HTTP 201 responses.
- The pipeline architecture will maintain strict interface decoupling so that pipeline steps can be wrapped in asynchronous background task queues (e.g., Celery/ARQ via Redis) in future scaling phases without refactoring detection logic.

## Alternatives Considered
1. **Immediate Asynchronous Worker Architecture**: Routing every ingested event through a Redis stream/queue worker immediately. Rejected for initial phases to avoid premature distributed system debugging complexity while validating core detection logic.

## Consequences
- **Positive**: Immediate feedback on event ingestion requests, simplified test setup, simpler local debugging.
- **Negative**: High ingestion throughput might introduce REST response latency if ML feature extraction takes significant time.
