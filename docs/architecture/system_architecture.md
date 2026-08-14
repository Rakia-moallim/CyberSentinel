# System Architecture Specification

## 1. Overview

CyberSentinel is built as a modular monorepo containing a web dashboard application, REST API application, relational storage, caching/queuing services, and an embedded Machine Learning engine.

---

## 2. Component Blueprint

### 2.1 Next.js Web Application (`apps/web`)
- **Framework**: Next.js (App Router), React, TypeScript.
- **Styling**: Tailwind CSS with shadcn/ui component primitive patterns.
- **Data Fetching & State**: TanStack Query (React Query) for API synchronization and caching.
- **Charting**: Recharts for rendering threat volume time-series, severity distributions, top IPs, and user anomaly indicators.
- **Responsibilities**:
  - Authenticated Security Operations Center (SOC) dashboard.
  - Telemetry event browser with multi-field filtering and pagination.
  - Alert investigation workflow views (triage, status changes, analyst assignment, evidence inspection).
  - Security analytics and reporting interfaces.
  - User administration and audit log viewing.

### 2.2 FastAPI Backend Application (`apps/api`)
- **Framework**: FastAPI (Python 3.11+), Pydantic v2 for data schemas, SQLAlchemy 2.0 ORM.
- **Database Migrations**: Alembic.
- **Responsibilities**:
  - REST API endpoint handlers under `/api/v1`.
  - Authentication controller issuing JWT tokens and validating credentials against hashed passwords (`argon2` or `bcrypt`).
  - Server-side Role-Based Access Control (RBAC) middleware verifying permissions per endpoint.
  - Ingestion pipeline processing single events, batch JSON arrays, and CSV file uploads.
  - Synchronous detection engine triggering deterministic rules against normalized security events.
  - Feature extraction service preparing telemetry context for ML anomaly scoring.
  - ML Engine inference invoking pre-trained Isolation Forest artifacts.
  - Risk scoring engine calculating unified threat scores (0-100).
  - Alert deduplication and lifecycle management.
  - Audit logging system recording critical administrative and analytical actions.

### 2.3 Database Layer (PostgreSQL)
- **Primary Data Store**: Relational SQL store with native JSONB support for unstructured event metadata.
- **Entities**:
  - `users`: User identity, password hashes, active status, roles.
  - `security_events`: Ingested security log events and normalized parameters.
  - `alerts`: Aggregated incident alerts with assigned severity, risk scores, analyst metadata.
  - `detection_rules`: Rule definitions, thresholds, enabled status, rule configurations.
  - `detection_results`: Rule and ML execution outputs tied to security events.
  - `audit_logs`: Audit trail of security operations.
  - `model_versions`: Registry tracking trained ML model metrics, parameters, and artifact paths.

### 2.4 Cache & Messaging Layer (Redis)
- **Primary Roles**:
  - Session and API rate-limiting cache.
  - Temporary aggregation window store for windowed rule evaluations (e.g. counting failures in 5-minute windows).
  - Task queue broker for background event processing (future async enhancement).

### 2.5 Machine Learning Engine
- **Framework**: scikit-learn, pandas, NumPy, joblib.
- **Algorithm**: Unsupervised Isolation Forest.
- **Responsibilities**:
  - Feature extraction from rolling telemetry windows.
  - Model inference producing raw anomaly scores normalized to a 0–100 scale.
  - Versioned model serialization in `data/models/`.
  - Explainability service outputting top feature deviations explaining flagged anomalies.

---

## 3. Communication Patterns

- **Web ↔ API**: HTTPS REST requests passing JSON payloads with `Authorization: Bearer <JWT>` headers.
- **API ↔ PostgreSQL**: SQLAlchemy asynchronous connection pool over PostgreSQL wire protocol.
- **API ↔ Redis**: `redis-py` async connection pool.
- **API ↔ ML Engine**: In-memory Python function invocations loading joblib model binaries.
