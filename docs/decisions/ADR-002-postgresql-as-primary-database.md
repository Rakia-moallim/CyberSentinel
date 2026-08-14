# ADR-002: PostgreSQL as Primary Database

## Status
Accepted

## Date
2026-08-08

## Context
CyberSentinel needs to store structured relational data (users, roles, detection rules, alerts, model metadata, audit logs) while handling security event telemetry that may contain variable, vendor-specific payload attributes.

## Decision
Use PostgreSQL as the primary database, utilizing relational tables for normalized entities and JSONB columns for flexible raw event metadata (`security_events.metadata`).

## Alternatives Considered
1. **MongoDB / NoSQL Document Store**: High flexibility for log documents, but weak support for strict relational integrity across users, roles, audit logs, and alerts.
2. **SQLite**: Good for lightweight local testing, but lacks native JSONB indexing performance, concurrent connection scaling, and production parity.

## Consequences
- **Positive**: Strict relational constraints and foreign keys, robust index support (B-tree, GIN for JSONB), full transaction ACID guarantees, native Alembic migration support.
- **Negative**: Requires running a PostgreSQL service instance in Docker during local development.
