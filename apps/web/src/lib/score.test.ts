import { describe, expect, it } from "vitest";
import { formatCurrency, scoreTone } from "./score";

describe("score utilities", () => {
  it("maps high confidence scores to the strongest tone", () => {
    expect(scoreTone(91)).toBe("emerald");
  });

  it("formats cost estimates for audit logs", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });
});
