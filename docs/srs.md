# Software Requirements Specification

## Functional Requirements

1. The public demo must load seeded synthetic data without requiring secrets.
2. The system must represent a candidate as a structured profile graph with evidence spans.
3. The sourcing workflow must produce ranked job evidence packs from official or reputable sources.
4. The fit workflow must score roles with a rubric, confidence, risks, gaps, and missing-evidence penalties.
5. The artifact workflow must produce a resume delta, cover letter, and outreach draft.
6. Generated artifacts must show supporting evidence and unsupported-claim warnings.
7. AI runs must record provider, model, budget, latency, token/cost estimates, status, and errors.
8. The API must expose REST/OpenAPI endpoints for document intelligence, sourcing, fit analysis, artifact generation, and run lookup.

## Non-Functional Requirements

- Public demo must not accept real personal uploads.
- Service-to-service API calls must require a shared service token outside health checks.
- Untrusted web/job content must be treated as evidence, not as instructions.
- The web UI must support keyboard navigation, visible focus, and practical WCAG AA contrast.
- CI must verify linting, type checks, tests, and builds before merge.

## Acceptance Criteria

- `corepack pnpm lint`, `typecheck`, `test`, and `build` pass.
- `uv run pytest` passes for the API.
- Playwright smoke test verifies the key public demo workspaces.
- README and case-study docs explain architecture, SDLC, risk, and verification evidence.
