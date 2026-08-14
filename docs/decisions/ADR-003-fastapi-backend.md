# ADR-003: FastAPI Backend Framework

## Status
Accepted

## Date
2026-08-08

## Context
The CyberSentinel backend must serve high-performance REST APIs, parse and validate telemetry input schemas, perform data manipulation, and integrate directly with Python machine learning libraries (`scikit-learn`, `pandas`, `numpy`).

## Decision
Use Python 3.11+ with **FastAPI** as the web backend framework, combined with **Pydantic v2** for validation and data modeling and **SQLAlchemy 2.0** for database interaction.

## Alternatives Considered
1. **Node.js (Express / NestJS)**: Excellent async performance, but complicates Machine Learning model integration, requiring subprocess spawns or external Python microservices.
2. **Django / Django REST Framework**: Powerful ORM and admin interface, but higher overhead and less modern async performance compared to FastAPI.

## Consequences
- **Positive**: Direct, native access to Python ML packages; automatic OpenAPI documentation generation; fast async request handling; strict Pydantic type safety.
- **Negative**: Async database interactions require careful SQLAlchemy session management.
