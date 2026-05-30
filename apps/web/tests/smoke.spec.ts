import { expect, test } from "@playwright/test";

test("public demo exposes the core CareerOS AI workspaces", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /evidence-backed ai career copilot/i })).toBeVisible();
  await expect(page.getByRole("button", { name: "Dashboard" })).toBeVisible();
  await expect(page.getByText("Seeded public demo")).toBeVisible();

  await page.getByRole("button", { name: "Artifacts" }).click();
  await expect(page.getByRole("heading", { name: "Artifact Package" })).toBeVisible();

  await page.getByRole("button", { name: "Evaluations" }).click();
  await expect(page.getByRole("heading", { name: "AI Evaluation Suite" })).toBeVisible();
});
