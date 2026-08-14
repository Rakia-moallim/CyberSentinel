# ADR-006: Isolation Forest for Behavioral Anomaly Detection

## Status
Accepted

## Date
2026-08-08

## Context
Rule-based systems struggle to catch novel or subtle zero-day behavioral shifts (unusual event volume, subtle ratio changes, off-hours access pattern shifts). Unsupervised machine learning can flag telemetry vectors that deviate significantly from historical baselines.

## Decision
Select **Isolation Forest** (from `scikit-learn`) as the primary anomaly detection algorithm:
- Operates on engineered multi-dimensional feature vectors (events/min, failure ratios, unique IP counts, privilege event counts).
- Models are trained on historical/synthetic normal activity and serialized with metadata (`data/models/`).
- Outputs an anomaly score that feeds into the risk scoring engine.
- Feature attribution logic provides human-understandable notes explaining feature drivers behind anomaly scores.

## Alternatives Considered
1. **Supervised Classification (Random Forest / XGBoost)**: Requires large quantities of labeled attack data, causing models to fail on unseen novel attack vectors.
2. **Autoencoders / Deep Learning**: High computational complexity, harder model interpretability, and excessive dependency footprint for tabular security features.

## Consequences
- **Positive**: Highly effective for tabular anomaly detection, low inference latency, easy persistence with `joblib`.
- **Negative**: Sensitivity to feature scaling and contamination hyperparameter tuning.
