# ADR-004: JWT Authentication and Server-Side Authorization

## Status
Accepted

## Date
2026-08-08

## Context
CyberSentinel requires stateless authentication for REST API endpoints and strict role-based access control (RBAC) to enforce security boundaries across ADMIN, SECURITY_ANALYST, and VIEWER roles.

## Decision
Implement stateless JSON Web Token (JWT) authentication:
- Issue JWTs upon successful credential authentication via `POST /api/v1/auth/login`.
- Embed minimal identity claims (`sub`, `username`, `role`, `exp`).
- Secure password hashes using modern password hashing algorithms (`argon2id`/`bcrypt`).
- Enforce server-side authorization checks using FastAPI dependency guards on every protected endpoint.

## Alternatives Considered
1. **Server-Side Session Cookies**: Requires persistent session state store shared across instances; increases state management complexity for API clients.
2. **Basic Authentication**: Transmits credentials with every HTTP request; insecure without heavy session layer wrapping.

## Consequences
- **Positive**: Stateless validation, clear separation between web UI and API authentication, simple deployment.
- **Negative**: Invalidating leaked tokens prior to expiration requires blacklist caching in Redis.
