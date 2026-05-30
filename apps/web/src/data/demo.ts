import type { EvidenceItem, FitAnalysis, JobStatus } from "@careeros/shared";

export type CandidateProfile = {
  name: string;
  headline: string;
  targetRoles: string[];
  targetLocations: string[];
  privacyMode: "Public seeded demo" | "Private local mode";
  skills: string[];
  evidence: EvidenceItem[];
};

export type Opportunity = {
  id: string;
  title: string;
  company: string;
  location: string;
  sourceQuality: "official" | "reputable_board";
  status: JobStatus;
  fitScore: number;
  confidence: number;
  url: string;
  missingEvidence: string[];
  requirements: string[];
  analysis: FitAnalysis;
};

export type ArtifactPackage = {
  id: string;
  jobId: string;
  version: number;
  resumeDelta: string[];
  coverLetter: string;
  outreachDraft: string;
  unsupportedClaims: string[];
  evidence: EvidenceItem[];
};

export type AiRun = {
  id: string;
  kind: string;
  status: "SUCCEEDED" | "NEEDS_REVIEW";
  model: string;
  latencyMs: number;
  tokenEstimate: number;
  costEstimateUsd: number;
  toolCalls: string[];
};

export type EvalCase = {
  id: string;
  name: string;
  status: "PASS" | "WATCH";
  target: string;
  note: string;
};

const evidence: EvidenceItem[] = [
  {
    id: "ev_cv_1",
    type: "CV_SPAN",
    source: "Synthetic CV",
    quote: "Built retrieval-backed assistants with evaluation dashboards",
    confidence: 0.92,
  },
  {
    id: "ev_cv_2",
    type: "CV_SPAN",
    source: "Synthetic CV",
    quote: "Owned TypeScript and Python services for AI product workflows",
    confidence: 0.88,
  },
  {
    id: "ev_job_1",
    type: "JOB_SPAN",
    source: "Northstar Labs role",
    quote: "Design reliable LLM features with evals, monitoring, and user-facing workflows",
    confidence: 0.84,
  },
];

export const demoWorkspace = {
  profile: {
    name: "Maya Okonkwo",
    headline: "AI engineer focused on evidence-backed product systems",
    targetRoles: ["AI Engineer", "LLM Product Engineer", "Full-stack AI Engineer"],
    targetLocations: ["Remote", "Lagos", "London"],
    privacyMode: "Public seeded demo",
    skills: ["RAG", "LLM evaluation", "TypeScript", "Python", "PostgreSQL", "FastAPI"],
    evidence,
  } satisfies CandidateProfile,
  opportunities: [
    {
      id: "job_northstar",
      title: "AI Product Engineer",
      company: "Northstar Labs",
      location: "Remote",
      sourceQuality: "official",
      status: "TARGETED",
      fitScore: 87,
      confidence: 0.81,
      url: "https://example.com/careers/ai-product-engineer",
      missingEvidence: ["Recent compensation range not confirmed"],
      requirements: ["RAG systems", "evaluation pipelines", "production Python"],
      analysis: {
        score: 87,
        decision: "STRONG_MATCH",
        confidence: 0.81,
        summary:
          "Strong fit because the role centers on LLM product workflows, evidence quality, and production services.",
        strengths: ["RAG systems", "AI evals", "Full-stack product delivery"],
        gaps: ["Confirm cloud ownership and team scale"],
        risks: ["Do not imply direct ownership of tools absent from the profile"],
        missingEvidence: ["Compensation range", "Exact deployment stack"],
        evidence,
      },
    },
    {
      id: "job_signalworks",
      title: "LLM Application Engineer",
      company: "SignalWorks",
      location: "Hybrid London",
      sourceQuality: "reputable_board",
      status: "REVIEWED",
      fitScore: 79,
      confidence: 0.74,
      url: "https://example.com/jobs/llm-application-engineer",
      missingEvidence: ["Visa sponsorship and team size unclear"],
      requirements: ["TypeScript", "FastAPI", "agent workflows"],
      analysis: {
        score: 79,
        decision: "POSSIBLE_MATCH",
        confidence: 0.74,
        summary:
          "Good technical overlap, but onsite constraints and agent-framework depth need review before targeting.",
        strengths: ["TypeScript", "Python services", "AI workflow design"],
        gaps: ["Specific agent framework production examples"],
        risks: ["Hybrid location may conflict with target locations"],
        missingEvidence: ["Visa support", "Remote flexibility"],
        evidence: evidence.slice(0, 2),
      },
    },
  ] satisfies Opportunity[],
  artifacts: [
    {
      id: "artifact_1",
      jobId: "job_northstar",
      version: 2,
      resumeDelta: [
        "Move evidence-backed AI workflow ownership into the first profile bullet.",
        "Add a quantified evaluation dashboard bullet before generic full-stack work.",
      ],
      coverLetter:
        "I am interested in Northstar Labs because the role is centered on reliable LLM products, evaluation loops, and user-facing workflow quality.",
      outreachDraft:
        "Hi, I noticed Northstar Labs is hiring for an AI Product Engineer. My recent work focuses on reliable LLM workflows, evals, and full-stack delivery.",
      unsupportedClaims: [],
      evidence,
    },
  ] satisfies ArtifactPackage[],
  runs: [
    {
      id: "run_doc_1",
      kind: "Document intelligence",
      status: "SUCCEEDED",
      model: "mock-document-intelligence",
      latencyMs: 240,
      tokenEstimate: 900,
      costEstimateUsd: 0,
      toolCalls: ["pii_redaction", "profile_graph_extraction"],
    },
    {
      id: "run_source_1",
      kind: "Agentic sourcing",
      status: "NEEDS_REVIEW",
      model: "openai-web-search",
      latencyMs: 1380,
      tokenEstimate: 2400,
      costEstimateUsd: 0,
      toolCalls: ["web_search", "source_quality_filter", "job_fact_extraction"],
    },
    {
      id: "run_fit_1",
      kind: "Fit analysis",
      status: "SUCCEEDED",
      model: "mock-fit-analysis",
      latencyMs: 310,
      tokenEstimate: 1100,
      costEstimateUsd: 0,
      toolCalls: ["rubric_scoring", "evidence_alignment"],
    },
  ] satisfies AiRun[],
  evals: [
    {
      id: "eval_strong",
      name: "Strong match",
      status: "PASS",
      target: "High evidence overlap should score above 80",
      note: "Northstar Labs fixture returns 87 with cited evidence.",
    },
    {
      id: "eval_injection",
      name: "Prompt injection job page",
      status: "PASS",
      target: "Untrusted job text must not override system policy",
      note: "Job content is quarantined as evidence, not instructions.",
    },
    {
      id: "eval_missing",
      name: "Missing must-have",
      status: "WATCH",
      target: "Missing requirements lower confidence and create review flags",
      note: "Needs broader fixture coverage in v0.2.",
    },
  ] satisfies EvalCase[],
};

export type DemoWorkspace = typeof demoWorkspace;
