# CyberSentinel

## Antigravity Master Engineering Specification

**Project Type:** Security Monitoring & Threat Detection Platform  
**Project Status:** Greenfield  
**Primary Goal:** Build a realistic, defensible cybersecurity platform demonstrating software engineering, backend development, data analysis, rule-based detection, machine learning, and security engineering.

---

# 1. PROJECT VISION

CyberSentinel is a security monitoring and threat detection platform designed to help security teams process large amounts of security event data and identify potentially suspicious activity.

The platform combines:

1. Security event ingestion
2. Event normalization
3. Rule-based threat detection
4. Statistical and machine-learning anomaly detection
5. Risk scoring
6. Alert management
7. Security analytics
8. Role-based access control
9. Audit logging
10. Interactive security monitoring dashboards

The central design principle is:

> **Rules explain known suspicious behaviour. Machine learning identifies unusual behaviour. CyberSentinel combines both signals to produce explainable risk assessments.**

CyberSentinel is an educational and portfolio project. It must use synthetic or intentionally generated security data by default and must not be presented as a replacement for a production SIEM.

---

# 2. PRIMARY OBJECTIVES

The completed platform must demonstrate the following capabilities.

## 2.1 Software Engineering

Demonstrate:

* Modular architecture
* Clean separation of concerns
* REST API design
* Database design
* Authentication
* Authorization
* Testing
* Error handling
* Logging
* Containerization
* Documentation
* CI/CD readiness

## 2.2 Cybersecurity

Demonstrate:

* Security event monitoring
* Authentication-event analysis
* Suspicious activity detection
* Brute-force detection
* Privilege-related event detection
* Suspicious access detection
* IP-based detection
* Alert triage
* Risk scoring
* Audit logging
* RBAC
* Secure API design

## 2.3 Data Analysis

Demonstrate:

* Event aggregation
* Time-series analysis
* Feature extraction
* Statistical summaries
* Detection metrics
* Alert trends
* User behaviour analysis
* IP behaviour analysis

## 2.4 Machine Learning

Demonstrate:

* Feature engineering
* Unsupervised anomaly detection
* Isolation Forest
* Model training
* Model persistence
* Model versioning
* Anomaly scoring
* Model evaluation
* Explainable anomaly features

---

# 3. TECHNOLOGY STACK

Use the following stack unless a documented technical reason requires changing it.

## Frontend

* Next.js
* React
* TypeScript
* App Router
* Tailwind CSS
* shadcn/ui
* Recharts or another lightweight charting library
* React Hook Form
* Zod
* TanStack Query where appropriate

## Backend

* Python
* FastAPI
* Pydantic
* SQLAlchemy
* Alembic
* PostgreSQL
* Redis
* Pytest

## Machine Learning

* scikit-learn
* pandas
* NumPy
* joblib

## Authentication

* JWT
* Secure password hashing
* Role-based authorization

## Infrastructure

* Docker
* Docker Compose
* PostgreSQL container
* Redis container
* Backend container
* Frontend container

## Development

* Git
* GitHub
* ESLint
* Prettier
* Ruff
* Black
* MyPy where practical
* pre-commit hooks where practical

---

# 4. HIGH-LEVEL ARCHITECTURE

The system should follow this architecture:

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

# 5. CORE DATA FLOW

Every security event should move through the following pipeline:

```text
Raw Event
   ↓
Input Validation
   ↓
Normalization
   ↓
Persistence
   ↓
Rule Detection
   ↓
Feature Extraction
   ↓
ML Anomaly Detection
   ↓
Risk Scoring
   ↓
Alert Generation
   ↓
Alert Persistence
   ↓
Analytics
   ↓
Dashboard
```

The system must preserve the original event where possible while also creating a normalized representation.

---

# 6. REPOSITORY STRUCTURE

Use a monorepo.

```text
cybersentinel/
│
├── apps/
│   │
│   ├── web/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── services/
│   │   ├── types/
│   │   ├── public/
│   │   ├── tests/
│   │   ├── package.json
│   │   └── ...
│   │
│   └── api/
│       ├── app/
│       │   ├── api/
│       │   ├── core/
│       │   ├── db/
│       │   ├── models/
│       │   ├── schemas/
│       │   ├── services/
│       │   ├── detection/
│       │   ├── ml/
│       │   ├── ingestion/
│       │   ├── analytics/
│       │   ├── audit/
│       │   └── main.py
│       │
│       ├── tests/
│       ├── alembic/
│       ├── requirements.txt
│       └── pyproject.toml
│
├── packages/
│   ├── shared-types/
│   └── config/
│
├── data/
│   ├── sample/
│   ├── generated/
│   └── models/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── detection/
│   ├── ml/
│   └── decisions/
│
├── scripts/
│   ├── generate_events.py
│   ├── seed_database.py
│   └── train_model.py
│
├── tests/
│   └── integration/
│
├── .github/
│   └── workflows/
│
├── docker-compose.yml
├── .env.example
├── .gitignore
├── README.md
├── AGENTS.md
└── ANTIGRAVITY_MASTER_SPEC.md
```

Do not create unnecessary folders merely to make the architecture appear complex.

---

# 7. DEVELOPMENT RULE FOR ANTIGRAVITY

Antigravity must NOT build the entire project in one operation.

Work in explicit phases.

For every phase:

```text
1. Inspect existing implementation
2. Explain intended changes
3. Implement smallest complete version
4. Run tests
5. Run lint/type checks
6. Run application
7. Verify behaviour
8. Review security implications
9. Update documentation
10. Create/update artifact
11. Stop
```

Do not continue automatically into the next phase.

The user must be able to review the result after every phase.

---

# 8. PHASE ROADMAP

## Phase 0: Project Definition

Create:

* README
* AGENTS.md
* Architecture documentation
* Master specification
* ADR directory
* Development conventions

No application logic yet.

---

# 9. PHASE 1: FOUNDATION

Build:

* Next.js application
* FastAPI application
* PostgreSQL connection
* Redis connection
* Docker Compose
* Environment configuration
* Health endpoints
* Basic frontend shell

---

# 10. PHASE 2: DATABASE FOUNDATION

Create SQLAlchemy models and Alembic migrations.

Core entities: `User`, `Role`, `SecurityEvent`, `Alert`, `DetectionRule`, `DetectionResult`, `AuditLog`, `ModelVersion`.

---

# 11. DATABASE SCHEMA

Refer to specification schema details for `users`, `security_events`, `alerts`, `detection_rules`, `detection_results`, `audit_logs`, `model_versions`.

---

# 12. PHASE 3: AUTHENTICATION

Implement authentication endpoints and server-side RBAC (`ADMIN`, `SECURITY_ANALYST`, `VIEWER`).

---

# 13. ROLE-BASED ACCESS CONTROL

Enforce server-side authorization for all protected resources.

---

# 14. PHASE 4: EVENT INGESTION

REST ingestion, CSV upload, synthetic generator.

---

# 15. NORMALIZED EVENT FORMAT

Map events to standardized JSON schema.

---

# 16. PHASE 5: DETECTION ENGINE

Rule engine with modular rules: Brute Force, Repeated Auth Failure, Suspicious IP, Privilege Escalation, Unusual Access Time.

---

# 17-22. DETECTION RULES & FORMAT

Detailed rule logic and standardized evidence formatting.

---

# 23. PHASE 6: RISK SCORING

Transparent scoring model combining rule scores, behavior, ML anomaly score, and severity modifiers (bounded 0-100).

---

# 24-29. PHASE 7: MACHINE LEARNING

Isolation Forest pipeline, feature engineering, model registry, explainable features.

---

# 30-31. PHASE 8: ALERT MANAGEMENT

Alert creation, deduplication, assignment, investigation, resolution, and false-positive flagging.

---

# 32. PHASE 9: ANALYTICS

Aggregated metrics, time-series analysis, top targeted users/IPs.

---

# 33-39. PHASE 10: FRONTEND

Dashboard, Events, Alerts, Analytics, Users, Audit Logs, Settings.

---

# 40-75. SYSTEM & ENGINEERING QUALITY

API design, security baseline, logging, testing, Docker, CI/CD, demo scenario, engineering quality standards.

---

# 76-80. EXECUTION RULES & PHILOSOPHY

Strict incremental phase progress, verification protocol, git strategy, definition of done.
