# SDLC Operating Standard

CareerOS AI uses SDLC gating as a hard engineering control. The default is to slow down long enough to make the work clear, testable, reviewable, and safe before code changes begin.

## 1. Task Classification

Classify every software engineering task before edits.

| Classification | Use For | Required Gate |
| --- | --- | --- |
| Full SDLC | New apps, new features, UI/UX work, AI/data/API/schema/security/deployment changes, cross-module work, production-grade or portfolio-facing work | Complete readiness gate, accepted issue/spec, design/architecture gates when relevant |
| Light Gate | Tiny low-risk docs edits, one-line config fixes, simple test updates, clearly isolated bug fixes | Goal, scope, acceptance criteria, risk note, verification evidence |

Never skip the goal, acceptance criteria, verification evidence, or final status report.

## 2. Readiness Gate

Before editing code, the issue or local spec must answer:

- What is the goal?
- Who is the stakeholder or user?
- What is in scope?
- What is out of scope?
- What target environment is affected?
- What constraints and risks exist?
- What acceptance criteria are testable?
- What commands, screenshots, API calls, evals, or runtime evidence will verify completion?
- Is a design artifact required?
- Is an ADR or architecture note required?

If any required answer is missing, pause and ask the smallest necessary question. If the repo has no issue tracker or templates, create a local ready-to-build spec first and wait for acceptance.

## 3. SDLC Stages

### Intake
Capture the objective, stakeholder/user, scope, constraints, target environment, and Definition of Done.

### Requirements
Define user stories or functional requirements, non-functional requirements, edge cases, acceptance criteria, data handling expectations, and failure behavior.

### Design
Design is mandatory for UI/UX changes, new screens, dashboards, flows, visual systems, and major layout changes. Use Figma or another accepted design artifact before implementation unless the issue explicitly says design is not required and explains why.

### Architecture
Create or update an ADR or architecture note for stack, schema, API, AI behavior, security, deployment, cross-module, or data-flow decisions. Architecture notes must include options considered, tradeoffs, decision, consequences, and verification impact.

### Implementation
Implementation starts only from a ready issue/spec. Keep changes scoped to accepted requirements. Do not add speculative features, broad refactors, or unrelated cleanup.

### Testing
Run stack-appropriate verification:

- Typecheck and lint.
- Unit and component tests.
- Integration/API tests.
- E2E/browser smoke tests for user flows.
- Accessibility checks for UI work.
- AI eval fixtures for AI behavior.
- Build verification.
- Runtime/API proof where behavior depends on a running service.

Skipped checks must be justified in the final report.

### Review
Final reports must include:

- Status: accepted, escalated, or blocked.
- Acceptance checklist with pass/fail status.
- Evidence: commands, logs, screenshots, API proof, eval results, or CI links.
- Risk and security notes.
- Unresolved gaps.
- Need for human input, if any.

### Release And Maintenance
For production-grade work, update changelog, risk log, docs, deployment notes, backlog, and release notes. Production deploys happen only after explicit approval.

## 4. Variance Protocol

If requirements, design, architecture, security posture, privacy behavior, or scope changes mid-work:

1. Stop implementation.
2. Document the variance from the accepted issue/spec.
3. Explain options and tradeoffs.
4. Wait for approval before continuing.

This includes discovering that a requested approach is unsafe, conflicts with project constraints, or would create hidden maintenance cost.

## 5. Approval Gates

Explicit approval is required before:

- Production deploys.
- Billing or paid resource changes.
- Destructive data operations.
- Secret creation, rotation, storage, or exposure risk.
- Auth/security posture changes.
- Privacy-sensitive actions or real personal-data processing.

## 6. Default Artifacts

Production-grade projects should maintain:

- Vision.
- SRS or requirements spec.
- Roadmap.
- ADRs.
- Risk log.
- Test plan.
- Issue and PR templates.
- Changelog.
- Release notes when shipping.

Every non-trivial change should link to an issue or spec and acceptance evidence.

## 7. CareerOS AI Enforcement

CareerOS AI enforces this standard through:

- Root `AGENTS.md` for agent behavior.
- GitHub feature issue template for readiness gates.
- Pull request template for acceptance evidence.
- SDLC docs in `docs/`.
- CI and local verification commands.