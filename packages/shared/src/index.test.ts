import { describe, expect, it } from "vitest";
import { fitAnalysisSchema, JOB_STATUS_LABELS } from "./index.js";

describe("shared schemas", () => {
  it("accepts an evidence-backed fit analysis", () => {
    const parsed = fitAnalysisSchema.parse({
      score: 86,
      decision: "STRONG_MATCH",
      confidence: 0.82,
      summary: "Strong evidence for applied AI product work.",
      strengths: ["LLM systems", "Evaluation discipline"],
      gaps: ["No explicit LangGraph production ownership"],
      risks: [],
      missingEvidence: [],
      evidence: [
        {
          id: "ev_1",
          type: "CV_SPAN",
          source: "Synthetic CV",
          quote: "Built retrieval-backed support assistant",
          confidence: 0.9,
        },
      ],
    });

    expect(parsed.score).toBe(86);
  });

  it("keeps the standard job pipeline labels stable", () => {
    expect(JOB_STATUS_LABELS.TARGETED).toBe("Targeted");
  });
});
