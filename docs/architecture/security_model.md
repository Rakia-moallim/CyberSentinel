# Security Model & Authorization Architecture

## 1. Authentication Architecture

- **Protocol**: JSON Web Token (JWT) over HTTPS.
- **Hashing Standard**: Passwords hashed using `argon2id` or `bcrypt` with high cost factors before database storage. Plaintext passwords are never saved or logged.
- **Token Claims**: JWT payload contains `sub` (user_id), `username`, `role`, `exp` (expiration timestamp), `iat` (issued-at timestamp).
- **Token Lifecycle**:
  - Access Token: Short-lived (e.g. 30 minutes).
  - Refresh Token: Stored securely, used to issue new access tokens.
  - Logout: Invalidates refresh token session.

---

## 2. Role-Based Access Control (RBAC) Matrix

Server-side authorization is strictly enforced at every API endpoint using FastAPI dependency injection (`RequireRole` guards).

| Feature / Resource Operation | ADMIN | SECURITY_ANALYST | VIEWER |
| :--- | :---: | :---: | :---: |
| **View Dashboard & Analytics** | ✅ | ✅ | ✅ |
| **View Security Events** | ✅ | ✅ | ✅ |
| **Search & Filter Events** | ✅ | ✅ | ❌ |
| **View Alerts & Evidence** | ✅ | ✅ | ✅ |
| **Triage & Update Alerts** | ✅ | ✅ | ❌ |
| **Assign Alerts to Analysts** | ✅ | ✅ | ❌ |
| **Mark Alert False Positive** | ✅ | ✅ | ❌ |
| **Manage Users (Create/Edit)** | ✅ | ❌ | ❌ |
| **Configure Detection Rules** | ✅ | ❌ | ❌ |
| **Train & Activate ML Models** | ✅ | ❌ | ❌ |
| **View Audit Logs** | ✅ | ❌ | ❌ |

---

## 3. Audit Logging System

Every security-relevant operation creates an immutable record in the `audit_logs` table.

- **Captured Attributes**:
  - `timestamp`: UTC ISO 8601 execution time.
  - `user_id`: ID of user invoking action.
  - `action`: Audit action code (`LOGIN`, `CREATE_USER`, `UPDATE_ALERT`, `RESOLVE_ALERT`, `CREATE_RULE`, `MODEL_TRAINED`).
  - `resource_type`: Target entity (`USER`, `ALERT`, `RULE`, `MODEL`).
  - `resource_id`: ID of target entity.
  - `ip_address`: Request origin IP.
  - `user_agent`: Client browser/agent string.
  - `details`: Contextual metadata payload.

---

## 4. API Security Controls

1. **Server-Side Enforcement**: All authorization checks are executed in Python endpoint handlers. Client-side UI hiding is strictly visual.
2. **Input Sanitization & Schema Validation**: Pydantic models validate all incoming request bodies, query params, and uploaded CSV headers.
3. **Prepared Statements**: SQLAlchemy ORM handles all database queries, preventing SQL injection vulnerabilities.
4. **CORS Configuration**: Restrict allowed origins strictly to configured frontend hosts.
5. **Sanitized Error Responses**: Internal tracebacks, database queries, and system secrets are hidden behind standardized, machine-readable API error envelopes (`code`, `message`).
