from enum import StrEnum
from typing import Literal
from uuid import UUID, uuid4

from pydantic import BaseModel, Field, HttpUrl


class RunStatus(StrEnum):
    queued = "QUEUED"
    running = "RUNNING"
    succeeded = "SUCCEEDED"
    failed = "FAILED"
    needs_review = "NEEDS_REVIEW"


class EvidenceType(StrEnum):
    cv_span = "CV_SPAN"
    job_span = "JOB_SPAN"
    web_source = "WEB_SOURCE"
    user_note = "USER_NOTE"
    eval_fixture = "EVAL_FIXTURE"


class RunBudget(BaseModel):
    max_tool_calls: int = Field(default=6, ge=0, le=50)
    max_pages_read: int = Field(default=8, ge=0, le=50)
    max_output_tokens: int = Field(default=1800, ge=256, le=12000)
    timeout_seconds: int = Field(default=60, ge=5, le=600)


class EvidenceItem(BaseModel):
    id: str
    type: EvidenceType
    source: str
    quote: str
    confidence: float = Field(ge=0, le=1)


class AuditMeta(BaseModel):
    provider: str
    model: str
    latency_ms: int
    token_estimate: int
    cost_estimate_usd: float
    tool_calls: list[str] = Field(default_factory=list)
    budget: RunBudget


class WorkflowRun(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    kind: Literal["document-intelligence", "sourcing", "fit-analysis", "artifact-package"]
    status: RunStatus
    message: str
    audit: AuditMeta
    result: dict


class DocumentIntelligenceRequest(BaseModel):
    candidate_name: str = "Maya Okonkwo"
    cv_text: str
    budget: RunBudget = Field(default_factory=RunBudget)


class SourcingRequest(BaseModel):
    target_role: str
    location: str = "Remote"
    source_policy: Literal["official_reputable"] = "official_reputable"
    budget: RunBudget = Field(default_factory=RunBudget)


class FitAnalysisRequest(BaseModel):
    candidate_summary: str
    job_title: str
    job_description: str
    budget: RunBudget = Field(default_factory=RunBudget)


class ArtifactPackageRequest(BaseModel):
    candidate_summary: str
    job_title: str
    company: str
    evidence: list[EvidenceItem] = Field(default_factory=list)
    budget: RunBudget = Field(default_factory=RunBudget)


class HealthResponse(BaseModel):
    status: Literal["ok"]
    service: Literal["careeros-api"]
    version: str


class SourceLink(BaseModel):
    label: str
    url: HttpUrl
    trust: Literal["official", "reputable_board", "unknown"]
