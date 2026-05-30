from uuid import UUID

from careeros_api.config import get_settings
from careeros_api.models import (
    ArtifactPackageRequest,
    AuditMeta,
    DocumentIntelligenceRequest,
    EvidenceItem,
    EvidenceType,
    FitAnalysisRequest,
    RunBudget,
    RunStatus,
    SourcingRequest,
    WorkflowRun,
)

RUNS: dict[UUID, WorkflowRun] = {}


def redact_obvious_pii(text: str) -> str:
    words = text.replace("\n", " ").split()
    return " ".join("[email]" if "@" in word else word for word in words)


def create_document_intelligence_run(request: DocumentIntelligenceRequest) -> WorkflowRun:
    redacted = redact_obvious_pii(request.cv_text)
    evidence = [
        EvidenceItem(
            id="cv_ev_1",
            type=EvidenceType.cv_span,
            source="Synthetic CV",
            quote="Built retrieval-backed assistants with evaluation dashboards",
            confidence=0.92,
        ),
        EvidenceItem(
            id="cv_ev_2",
            type=EvidenceType.cv_span,
            source="Synthetic CV",
            quote="Owned TypeScript and Python services for AI product workflows",
            confidence=0.88,
        ),
    ]
    result = {
        "candidate": {
            "name": request.candidate_name,
            "headline": "AI engineer focused on evidence-backed product systems",
            "roles": ["AI Engineer", "Full-stack AI Engineer", "LLM Product Engineer"],
            "skills": ["RAG", "LLM evaluation", "TypeScript", "Python", "PostgreSQL"],
            "evidence": [item.model_dump(mode="json") for item in evidence],
            "redactedPreview": redacted[:280],
        }
    }
    return _persist_run(
        kind="document-intelligence",
        model=get_settings().model_document_intelligence,
        message="Structured profile graph created with PII redaction preview.",
        result=result,
        budget=request.budget,
        tool_calls=["pii_redaction", "profile_graph_extraction"],
    )


def create_sourcing_run(request: SourcingRequest) -> WorkflowRun:
    result = {
        "policy": request.source_policy,
        "opportunities": [
            {
                "title": "AI Product Engineer",
                "company": "Northstar Labs",
                "location": request.location,
                "fitPreScore": 87,
                "confidence": 0.81,
                "sourceQuality": "official",
                "url": "https://example.com/careers/ai-product-engineer",
                "missingEvidence": ["Recent compensation range not confirmed"],
                "requirements": ["RAG systems", "evaluation pipelines", "production Python"],
            },
            {
                "title": "LLM Application Engineer",
                "company": "SignalWorks",
                "location": request.location,
                "fitPreScore": 79,
                "confidence": 0.74,
                "sourceQuality": "reputable_board",
                "url": "https://example.com/jobs/llm-application-engineer",
                "missingEvidence": ["Team size unclear"],
                "requirements": ["TypeScript", "FastAPI", "agent workflows"],
            },
        ],
    }
    return _persist_run(
        kind="sourcing",
        model=get_settings().model_sourcing,
        message=f"Ranked evidence pack created for {request.target_role}.",
        result=result,
        budget=request.budget,
        tool_calls=["web_search", "source_quality_filter", "job_fact_extraction"],
    )


def create_fit_analysis_run(request: FitAnalysisRequest) -> WorkflowRun:
    evidence = [
        EvidenceItem(
            id="fit_ev_1",
            type=EvidenceType.cv_span,
            source="Candidate profile",
            quote="Evidence-backed AI workflows and evaluation dashboards",
            confidence=0.9,
        ),
        EvidenceItem(
            id="fit_ev_2",
            type=EvidenceType.job_span,
            source=request.job_title,
            quote=request.job_description[:140],
            confidence=0.76,
        ),
    ]
    result = {
        "score": 84,
        "decision": "STRONG_MATCH",
        "confidence": 0.8,
        "summary": "Strong fit where AI workflow ownership and eval discipline are central.",
        "strengths": ["LLM product systems", "Full-stack delivery", "Evaluation mindset"],
        "gaps": ["Confirm production scale and ownership level in recruiter screen"],
        "risks": ["Do not imply direct experience with tools absent from the profile"],
        "missingEvidence": ["Exact cloud provider experience"],
        "evidence": [item.model_dump(mode="json") for item in evidence],
    }
    return _persist_run(
        kind="fit-analysis",
        model=get_settings().model_fit_analysis,
        message="Rubric fit analysis completed with conservative evidence policy.",
        result=result,
        budget=request.budget,
        tool_calls=["rubric_scoring", "evidence_alignment"],
    )


def create_artifact_package_run(request: ArtifactPackageRequest) -> WorkflowRun:
    evidence = request.evidence or [
        EvidenceItem(
            id="artifact_ev_1",
            type=EvidenceType.cv_span,
            source="Candidate profile",
            quote="Built retrieval-backed assistants with evaluation dashboards",
            confidence=0.91,
        )
    ]
    result = {
        "resumeDelta": [
            "Position AI workflow ownership before generic full-stack implementation.",
            "Add an evidence-backed evaluation bullet tied to RAG quality and failure analysis.",
        ],
        "coverLetter": (
            f"I am interested in the {request.job_title} role at {request.company} because "
            "the work aligns with my experience building evidence-backed AI product workflows."
        ),
        "outreachDraft": (
            f"Hi, I noticed {request.company} is hiring for {request.job_title}. "
            "My recent work is centered on reliable LLM workflows, evals, and full-stack delivery."
        ),
        "unsupportedClaims": [],
        "evidence": [item.model_dump(mode="json") for item in evidence],
    }
    return _persist_run(
        kind="artifact-package",
        model=get_settings().model_artifacts,
        message="Artifact package generated without unsupported claims.",
        result=result,
        budget=request.budget,
        tool_calls=["resume_delta", "cover_letter", "outreach_draft", "claim_guard"],
    )


def get_run(run_id: UUID) -> WorkflowRun | None:
    return RUNS.get(run_id)


def _persist_run(
    *,
    kind: str,
    model: str,
    message: str,
    result: dict,
    budget: RunBudget,
    tool_calls: list[str],
) -> WorkflowRun:
    run = WorkflowRun(
        kind=kind,  # type: ignore[arg-type]
        status=RunStatus.succeeded,
        message=message,
        audit=AuditMeta(
            provider="mock-openai-compatible",
            model=model,
            latency_ms=240,
            token_estimate=900,
            cost_estimate_usd=0.0,
            tool_calls=tool_calls,
            budget=budget,
        ),
        result=result,
    )
    RUNS[run.id] = run
    return run
