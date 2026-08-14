# CyberSentinel

> **Hybrid Threat Detection & Security Monitoring Platform**

CyberSentinel is an end-to-end security monitoring and threat detection platform designed to ingest security event telemetry, execute deterministic rule-based threat detection alongside machine learning anomaly detection, score risks, and present actionable alerts via an interactive Security Operations dashboard.

---

## Central Design Principle

> **"Rules explain known suspicious behaviour. Machine learning identifies unusual behaviour. CyberSentinel combines both signals to produce explainable risk assessments."**

---

## Key Capabilities & Features

- **Security Telemetry Ingestion**: Multi-channel ingestion (REST API, CSV batch upload, synthetic event generator).
- **Event Normalization & Validation**: Standardized JSON security event model with strict schema validation.
- **Rule-Based Threat Engine**: Deterministic detection rules for Brute Force, Repeated Auth Failures, Suspicious IP Activity, Privilege Escalation, and Unusual Access Times.
- **ML Anomaly Detection**: Unsupervised Isolation Forest model analyzing multi-dimensional user & IP behavioral features.
- **Explainable Risk Scoring**: Bounded 0–100 score combining rule detections, baseline deviations, ML scores, and severity weights.
- **Alert Management & Deduplication**: Intelligent alert grouping, assignment, status tracking, and analyst investigation workflows.
- **Role-Based Access Control (RBAC)**: Fine-grained backend authorization (`ADMIN`, `SECURITY_ANALYST`, `VIEWER`).
- **Audit Logging**: Immutable tracking of security-sensitive administrative and analytical operations.
- **Security Operations Dashboard**: Modern Next.js interface with real-time threat metrics, interactive filtering, and visual analytics.

---

## Architecture Overview

```text
                         ┌─────────────────────────┐
                         │        User              │
                         └────────────┬────────────┘
                                      │
                                      ▼
                         ┌─────────────────────────┐
                         │      Next.js Web App    │
                         │                         │
                         │ Dashboard               │
                         │ Events                  │
                         │ Alerts                  │
                         │ Analytics               │
                         │ Users                   │
                         │ Settings                │
                         └────────────┬────────────┘
                                      │
                                   REST API
                                      │
                                      ▼
                         ┌─────────────────────────┐
                         │       FastAPI API       │
                         │                         │
                         │ Authentication          │
                         │ Authorization           │
                         │ Events                  │
                         │ Alerts                  │
                         │ Detection               │
                         │ Analytics               │
                         │ ML                      │
                         │ Audit                   │
                         └────────────┬────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    │                 │                 │
                    ▼                 ▼                 ▼
             ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
             │ PostgreSQL  │   │    Redis    │   │ ML Engine   │
             │             │   │             │   │             │
             │ Users       │   │ Cache       │   │ Features    │
             │ Events      │   │ Queue       │   │ Isolation   │
             │ Alerts      │   │ Jobs        │   │ Forest      │
             │ Rules       │   │             │   │             │
             │ Audit Logs  │   │             │   │             │
             └─────────────┘   └─────────────┘   └─────────────┘
```

---

## 💻 Tech Stack

- **Frontend**: Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Recharts, TanStack Query.
- **Backend**: Python 3.11+, FastAPI, Pydantic, SQLAlchemy 2.0, Alembic, PostgreSQL, Redis, Pytest.
- **Machine Learning**: scikit-learn (Isolation Forest), pandas, NumPy, joblib.
- **Infrastructure & Tooling**: Docker, Docker Compose, Git, Ruff, Black, ESLint, Prettier.

---

## 📁 Monorepo Structure

```text
cybersentinel/
├── apps/
│   ├── web/            # Next.js Frontend Application
│   └── api/            # FastAPI Backend Application
├── packages/           # Shared TypeScript types & configuration
├── data/               # Datasets, generated logs, ML model artifacts
├── docs/               # Architecture, API, Detection, ML & ADR specs
├── scripts/            # Telemetry generator, seed & ML training scripts
├── docker-compose.yml  # Container orchestration specification
├── README.md           # Project Overview
├── AGENTS.md           # AI Agent Execution Protocol
└── ANTIGRAVITY_MASTER_SPEC.md # Master Engineering Specification
```

---

## 🛣️ Phase Roadmap

- [x] **Phase 0: Project Definition & Architecture Baseline**
- [ ] **Phase 1: Foundation (Monorepo, Next.js, FastAPI, Postgres, Redis, Docker)**
- [ ] **Phase 2: Database Schema & Alembic Migrations**
- [ ] **Phase 3: JWT Authentication & Role-Based Access Control (RBAC)**
- [ ] **Phase 4: Multi-Source Event Ingestion Pipeline & Synthetic Generator**
- [ ] **Phase 5: Modular Rule-Based Threat Detection Engine**
- [ ] **Phase 6: Multi-Signal Risk Scoring Service**
- [ ] **Phase 7: Machine Learning Anomaly Detection & Model Registry**
- [ ] **Phase 8: Alert Management & Deduplication Engine**
- [ ] **Phase 9: Security Analytics & Aggregation Endpoints**
- [ ] **Phase 10: Security Operations Dashboard & Web UI**

---

## 📄 License & Notice

CyberSentinel is an educational and portfolio engineering project. Telemetry utilized by default is synthetic. CyberSentinel is not intended as a substitute for an enterprise production SIEM.
