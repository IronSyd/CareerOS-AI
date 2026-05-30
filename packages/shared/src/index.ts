import { z } from "zod";

export const jobStatusSchema = z.enum([
  "DISCOVERED",
  "REVIEWED",
  "TARGETED",
  "APPLIED",
  "INTERVIEWING",
  "OFFER",
  "REJECTED",
  "ARCHIVED",
]);

export const fitDecisionSchema = z.enum([
  "STRONG_MATCH",
  "POSSIBLE_MATCH",
  "WEAK_MATCH",
  "SKIP",
]);

export const evidenceTypeSchema = z.enum([
  "CV_SPAN",
  "JOB_SPAN",
  "WEB_SOURCE",
  "USER_NOTE",
  "EVAL_FIXTURE",
]);

export const aiRunStatusSchema = z.enum([
  "QUEUED",
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "NEEDS_REVIEW",
]);

export const evidenceItemSchema = z.object({
  id: z.string(),
  type: evidenceTypeSchema,
  source: z.string(),
  quote: z.string(),
  confidence: z.number().min(0).max(1),
});

export const fitAnalysisSchema = z.object({
  score: z.number().int().min(0).max(100),
  decision: fitDecisionSchema,
  confidence: z.number().min(0).max(1),
  summary: z.string(),
  strengths: z.array(z.string()),
  gaps: z.array(z.string()),
  risks: z.array(z.string()),
  missingEvidence: z.array(z.string()),
  evidence: z.array(evidenceItemSchema),
});

export const artifactPackageSchema = z.object({
  resumeDelta: z.array(z.string()),
  coverLetter: z.string(),
  outreachDraft: z.string(),
  unsupportedClaims: z.array(z.string()),
  evidence: z.array(evidenceItemSchema),
});

export type JobStatus = z.infer<typeof jobStatusSchema>;
export type FitDecision = z.infer<typeof fitDecisionSchema>;
export type EvidenceItem = z.infer<typeof evidenceItemSchema>;
export type FitAnalysis = z.infer<typeof fitAnalysisSchema>;
export type ArtifactPackage = z.infer<typeof artifactPackageSchema>;

export const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  DISCOVERED: "Discovered",
  REVIEWED: "Reviewed",
  TARGETED: "Targeted",
  APPLIED: "Applied",
  INTERVIEWING: "Interviewing",
  OFFER: "Offer",
  REJECTED: "Rejected",
  ARCHIVED: "Archived",
};

export const FIT_DECISION_LABELS: Record<FitDecision, string> = {
  STRONG_MATCH: "Strong match",
  POSSIBLE_MATCH: "Possible match",
  WEAK_MATCH: "Weak match",
  SKIP: "Skip",
};
