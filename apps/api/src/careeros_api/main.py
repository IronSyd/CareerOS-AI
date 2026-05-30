from uuid import UUID

from fastapi import Depends, FastAPI, HTTPException

from careeros_api import __version__
from careeros_api.models import (
    ArtifactPackageRequest,
    DocumentIntelligenceRequest,
    FitAnalysisRequest,
    HealthResponse,
    SourcingRequest,
    WorkflowRun,
)
from careeros_api.security import require_service_token
from careeros_api.services import (
    create_artifact_package_run,
    create_document_intelligence_run,
    create_fit_analysis_run,
    create_sourcing_run,
    get_run,
)

app = FastAPI(
    title="CareerOS AI API",
    version=__version__,
    summary="AI workflow service for evidence-backed job search workflows.",
)


@app.get("/healthz", response_model=HealthResponse)
def healthz() -> HealthResponse:
    return HealthResponse(status="ok", service="careeros-api", version=__version__)


@app.post(
    "/v1/runs/document-intelligence",
    response_model=WorkflowRun,
    dependencies=[Depends(require_service_token)],
)
def document_intelligence(request: DocumentIntelligenceRequest) -> WorkflowRun:
    return create_document_intelligence_run(request)


@app.post(
    "/v1/runs/sourcing",
    response_model=WorkflowRun,
    dependencies=[Depends(require_service_token)],
)
def sourcing(request: SourcingRequest) -> WorkflowRun:
    return create_sourcing_run(request)


@app.post(
    "/v1/runs/fit-analysis",
    response_model=WorkflowRun,
    dependencies=[Depends(require_service_token)],
)
def fit_analysis(request: FitAnalysisRequest) -> WorkflowRun:
    return create_fit_analysis_run(request)


@app.post(
    "/v1/runs/artifact-package",
    response_model=WorkflowRun,
    dependencies=[Depends(require_service_token)],
)
def artifact_package(request: ArtifactPackageRequest) -> WorkflowRun:
    return create_artifact_package_run(request)


@app.get(
    "/v1/runs/{run_id}",
    response_model=WorkflowRun,
    dependencies=[Depends(require_service_token)],
)
def run_lookup(run_id: UUID) -> WorkflowRun:
    run = get_run(run_id)

    if not run:
        raise HTTPException(status_code=404, detail="Run not found")

    return run
