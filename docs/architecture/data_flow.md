# Security Event Data Flow Specification

## 1. Pipeline Overview

Every security event ingested into CyberSentinel moves through a 12-stage pipeline:

```text
Raw Event
   ↓
[1] Input Validation
   ↓
[2] Normalization
   ↓
[3] Persistence (PostgreSQL)
   ↓
[4] Rule Detection Engine
   ↓
[5] Feature Extraction Service
   ↓
[6] ML Anomaly Detection Engine
   ↓
[7] Multi-Signal Risk Scoring
   ↓
[8] Alert Generation & Deduplication
   ↓
[9] Alert Persistence (PostgreSQL)
   ↓
[10] Analytics Aggregation
   ↓
[11] Dashboard Updates
```

---

## 2. Pipeline Stages Detailed

### Stage 1: Input Validation
- Validates structure of raw JSON payload or CSV upload row against Pydantic schemas.
- Ensures valid timestamps, IP address formatting (IPv4/IPv6), string lengths, and required core fields.

### Stage 2: Normalization
- Converts raw event fields to the normalized schema:
  - `event_id`: Unique identifier string.
  - `timestamp`: UTC ISO 8601 string / datetime object.
  - `source`: Telemetry origin (e.g. `auth-service`, `vpn-gateway`).
  - `event_type`: Categorized type (`login`, `privilege_change`, `file_access`).
  - `severity`: Standardized enum (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`).
  - `username`, `source_ip`, `destination_ip`, `hostname`, `status`, `message`.
  - `metadata`: Preserved raw extra attributes stored as JSONB.

### Stage 3: Event Persistence
- Writes normalized security event record to PostgreSQL `security_events` table.

### Stage 4: Rule Detection Engine
- Passes event to active rule handlers (`BruteForceRule`, `SuspiciousIPRule`, `PrivilegeEscalationRule`, `RepeatedFailureRule`, `UnusualAccessRule`).
- Evaluates event against configured thresholds and window statistics.
- Outputs `DetectionResult` objects containing explicit rationale and evidence metrics.

### Stage 5: Feature Extraction Service
- Extracts rolling statistical features over defined time windows (e.g. 5m, 1h):
  - `events_per_minute`
  - `failed_login_count`, `successful_login_count`
  - `failure_ratio`
  - `unique_users`, `unique_source_ips`
  - `hour_of_day`, `day_of_week`
  - `privileged_event_count`

### Stage 6: ML Anomaly Detection Engine
- Feeds extracted feature vectors into the active Isolation Forest model.
- Model returns anomaly score indicating degree of deviation from learned baselines.
- Generates human-understandable explanation notes identifying top feature drivers.

### Stage 7: Multi-Signal Risk Scoring
- Integrates rule detection scores, ML anomaly scores, and severity weights into a single bounded 0-100 risk score:
  $$\text{Risk Score} = \min\left(100, \text{RuleScore} + \text{BehaviourScore} + \text{MLScore} + \text{SeverityWeight}\right)$$

### Stage 8: Alert Generation & Deduplication
- Checks if calculated risk score meets alert creation threshold (or rule explicitly triggers an alert).
- Applies deduplication key (`detection_type + source_ip + username + window`) to group multiple matching events into a single actionable incident alert.

### Stage 9: Alert Persistence
- Creates or updates matching record in PostgreSQL `alerts` table, linking related event IDs and detection results.

### Stage 10: Analytics Aggregation
- Recalculates or updates cached metric aggregations (top IPs, targeted users, severity breakdown, alert status counts).

### Stage 11: Dashboard Display
- Exposes updated metrics and alert queues through REST API endpoints for UI rendering.
