from fastapi.testclient import TestClient

from careeros_api.main import app

client = TestClient(app)
headers = {"X-Service-Token": "dev-service-token"}


def test_healthz_is_public() -> None:
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_protected_endpoint_requires_service_token() -> None:
    response = client.post(
        "/v1/runs/sourcing",
        json={"target_role": "AI Engineer"},
    )

    assert response.status_code == 401


def test_document_intelligence_redacts_email_and_creates_run() -> None:
    response = client.post(
        "/v1/runs/document-intelligence",
        headers=headers,
        json={
            "candidate_name": "Maya Okonkwo",
            "cv_text": "Maya built RAG systems. Contact maya@example.com",
        },
    )

    assert response.status_code == 200
    payload = response.json()
    assert payload["kind"] == "document-intelligence"
    assert payload["status"] == "SUCCEEDED"
    assert "[email]" in payload["result"]["candidate"]["redactedPreview"]


def test_sourcing_run_can_be_looked_up() -> None:
    created = client.post(
        "/v1/runs/sourcing",
        headers=headers,
        json={"target_role": "AI Product Engineer", "location": "Remote"},
    )

    assert created.status_code == 200
    run_id = created.json()["id"]

    fetched = client.get(f"/v1/runs/{run_id}", headers=headers)
    assert fetched.status_code == 200
    assert fetched.json()["result"]["opportunities"][0]["sourceQuality"] == "official"


def test_fit_analysis_is_evidence_backed() -> None:
    response = client.post(
        "/v1/runs/fit-analysis",
        headers=headers,
        json={
            "candidate_summary": "AI engineer with RAG and eval work",
            "job_title": "LLM Application Engineer",
            "job_description": "Build RAG systems, evals, and production services.",
        },
    )

    assert response.status_code == 200
    result = response.json()["result"]
    assert result["decision"] == "STRONG_MATCH"
    assert result["evidence"]


def test_artifact_package_contains_no_unsupported_claims_by_default() -> None:
    response = client.post(
        "/v1/runs/artifact-package",
        headers=headers,
        json={
            "candidate_summary": "AI engineer with evidence-backed systems",
            "job_title": "AI Product Engineer",
            "company": "Northstar Labs",
        },
    )

    assert response.status_code == 200
    result = response.json()["result"]
    assert result["unsupportedClaims"] == []
    assert "Northstar Labs" in result["coverLetter"]
