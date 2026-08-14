# AGENTS.md - CyberSentinel AI Engineering Instructions

Welcome AI Engineering Agent. This document governs all autonomous development activities within the **CyberSentinel** repository.

---

# 1. CORE OPERATIONAL DIRECTIVES

1. **Strict Phase Boundaries**: Never attempt to build the entire project in one step. Work in single, explicit phases as defined in `ANTIGRAVITY_MASTER_SPEC.md`.
2. **Read Specifications First**: Always inspect `ANTIGRAVITY_MASTER_SPEC.md`, `AGENTS.md`, and relevant architectural decision records (ADRs) in `docs/decisions/` before taking action.
3. **Inspect Existing State**: Check current repository structure and tests prior to proposing or writing changes.
4. **Transparent Scoring & Explainability**: Machine Learning outputs must **never** be presented as definitive proof of malicious activity—they indicate statistical anomalies relative to learned baselines. Rules explain known threats. ML highlights unexpected behaviour.
5. **Server-Side Enforcement**: Authorization (RBAC) and validation must be enforced on the backend (FastAPI). Frontend restrictions are UX conveniences, not security controls.
6. **Zero Secret Leaks**: Never hardcode credentials, JWT secrets, passwords, or private keys. Always use `.env` configuration.

---

# 2. PHASE WORKFLOW PROTOCOL

For every development phase, you must strictly follow this cycle:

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
11. Stop & request user review
```

---

# 3. VERIFICATION PROTOCOL

After completing implementation steps in any phase, execute:

1. **Static Analysis & Formatting**: Run code linters (`ruff`, `black`, `eslint`, `prettier`).
2. **Type Checks**: Run static type checkers (`mypy` for backend, `tsc` for frontend).
3. **Unit Tests**: Run unit test suites (`pytest`, `jest`).
4. **Integration Tests**: Execute API/DB/Redis integration checks where applicable.
5. **Build Check**: Ensure Next.js and FastAPI applications compile without warnings/errors.
6. **Security Review**: Check for unvalidated inputs, SQL parameters, plaintext credentials, missing RBAC checks.

---

# 4. REPOSITORY CONVENTIONS

- **Monorepo Layout**:
  - `apps/web`: Next.js 14+ frontend application.
  - `apps/api`: FastAPI Python backend service.
  - `packages/`: Shared TypeScript types and configuration modules.
  - `data/`: Sample datasets, generated events, and trained ML model artifacts.
  - `docs/`: System architecture, API specs, detection rules, ML design, ADRs.
  - `scripts/`: Generator, database seeding, and model training utilities.
- **Git Commit Messages**: Use concise conventional commits (e.g. `feat(api): add health endpoint`, `docs(architecture): add data flow spec`).

---

# 5. STRICT RULES

- **Rule 1**: Do not rewrite working architecture without explicit user approval.
- **Rule 2**: Do not introduce unvetted external dependencies.
- **Rule 3**: Do not alter technology stack decisions without an ADR.
- **Rule 4**: Do not delete or disable tests to make CI/CD pass.
- **Rule 5**: Do not suppress linting or type errors with wildcards or ignore statements without technical justification.
- **Rule 6**: Stop after reporting phase completion and wait for user authorization before advancing.
