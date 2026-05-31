# Agent Instructions

## Package Manager
- Use `pnpm` for the JS workspace and `uv` for `apps/api`.
- Use root scripts: `corepack pnpm lint`, `corepack pnpm typecheck`, `corepack pnpm test`, `corepack pnpm build`, `corepack pnpm test:e2e`.
- API checks: `cd apps/api && python -m uv run ruff check src tests` and `cd apps/api && python -m uv run pytest`.

## Default SDLC Gate
- Classify every coding task before edits: Full SDLC or Light Gate.
- Full SDLC applies to new apps, features, UI/UX, AI/data/API/schema/security/deployment, cross-module, and portfolio-facing work.
- Light Gate is only for tiny low-risk docs, one-line config, simple test, or isolated bug-fix work.
- Never skip: goal, scope, out-of-scope, target environment, acceptance criteria, risks/constraints, and verification evidence.
- Do not implement until a GitHub issue or local spec is ready and accepted. If missing, create/present the spec and wait.
- "Just implement" does not override missing gates. Ask the smallest necessary question when blocked.

## SDLC Stages
- Intake: objective, stakeholder/user, scope, constraints, target environment, Definition of Done.
- Requirements: functional requirements, non-functional requirements, edge cases, acceptance criteria.
- Design: required for UI/UX changes, new screens, dashboards, flows, visual systems, or major layouts. Use Figma or an accepted design artifact before code unless explicitly marked design-not-required with reason.
- Architecture: ADR or architecture note required for stack, schema, API, AI behavior, security, deployment, cross-module, or data-flow decisions.
- Implementation: work only from accepted requirements and keep changes scoped.
- Testing: run stack-appropriate lint, typecheck, unit, integration/API, e2e/browser, accessibility, AI eval, build, and runtime checks when relevant.
- Review: final report includes acceptance checklist, evidence, commands/results, screenshots/API proof when relevant, risks, and unresolved gaps.
- Release/Maintenance: update changelog, risk log, docs, deployment notes, backlog, and release notes for production-grade work.

## Variance And Approval
- Stop if requirements, design, architecture, security, or scope changes appear mid-work.
- Document the variance, options, and tradeoffs, then wait for approval before continuing.
- Explicit approval is required for production deploys, billing, destructive data operations, secrets, auth/security changes, and privacy-sensitive actions.

## Repo References
- Operating standard: `docs/sdlc-operating-standard.md`.
- Product requirements: `docs/srs.md`.
- Architecture: `docs/architecture/overview.md` and `docs/architecture/adr/`.
- Risk log: `docs/risk-log.md`.
- Test plan: `docs/test-plan.md`.

## Commit Attribution
AI commits MUST include:

```text
Co-Authored-By: Codex <codex@openai.com>
```