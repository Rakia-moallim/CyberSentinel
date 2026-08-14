# ADR-001: Monorepo Architecture

## Status
Accepted

## Date
2026-08-08

## Context
CyberSentinel requires coordinated development between a React/Next.js frontend web application, a Python/FastAPI backend API service, shared TypeScript schemas, data generation scripts, and system documentation. Managing separate repositories introduces friction in schema synchronization, integration testing, and local Docker setup.

## Decision
Adopt a monorepo architecture structure:
- `apps/web`: Next.js web application.
- `apps/api`: FastAPI REST API backend.
- `packages/`: Shared types and frontend config.
- `data/`: Datasets, synthetic telemetry, and ML model artifacts.
- `docs/`: Architecture specifications and ADRs.
- `scripts/`: Generator, database seed, and model training utilities.

## Alternatives Considered
1. **Multi-Repo Structure**: Separate repos for `cybersentinel-web` and `cybersentinel-api`. Rejected due to increased overhead for local development and split CI/CD pipelines.
2. **Single Unstructured Directory**: Mixing Python and Next.js files together. Rejected due to poor separation of concerns.

## Consequences
- **Positive**: Single repository clone, simplified Docker Compose orchestration, unified documentation, atomic commits spanning frontend and backend.
- **Negative**: Requires configuring toolchains (Node.js/npm and Python/pip/poetry) in the same workspace repository root.
