# CareerOS AI API

FastAPI service for CareerOS AI workflow runs. The current v0.1 service is
deterministic and secret-free so CI and the public demo remain reliable.

## Run

```bash
python -m uv sync --dev
python -m uv run uvicorn careeros_api.main:app --reload
```

## Test

```bash
python -m uv run pytest
```

Protected endpoints require:

```text
X-Service-Token: dev-service-token
```
