## Summary

-

## Linked Issue / Spec

Closes #

## Readiness Gate

- [ ] Goal, scope, and out-of-scope were explicit before implementation
- [ ] Acceptance criteria were testable
- [ ] Target environment was known
- [ ] Risks and constraints were named
- [ ] Verification evidence was defined before implementation
- [ ] Design artifact was accepted before UI/UX work, or design was explicitly not required with reason
- [ ] ADR / architecture note was added or updated for stack, schema, API, AI, security, deployment, cross-module, or data-flow decisions

## Acceptance Evidence

| Criterion | Evidence |
| --- | --- |
|  |  |

## Verification

- [ ] `git diff --check`
- [ ] `corepack pnpm lint`
- [ ] `corepack pnpm typecheck`
- [ ] `corepack pnpm test`
- [ ] `corepack pnpm build`
- [ ] `corepack pnpm test:e2e` when UI flow changed
- [ ] `cd apps/api && python -m uv run ruff check src tests` when API changed
- [ ] `cd apps/api && python -m uv run pytest` when API changed
- [ ] Accessibility evidence for UI changes
- [ ] AI eval evidence for AI behavior changes
- [ ] Runtime/API proof where behavior depends on a running service

Skipped checks and reason:

-

## UI / API Proof

Screenshots, recordings, API responses, logs, or CI links:

-

## Variance Check

- [ ] No requirements, design, architecture, security, or scope variance occurred
- [ ] Variance occurred and was documented in the issue/spec with approval

Variance notes:

-

## Risk And Security Notes

- [ ] No production deploy, billing change, destructive data operation, secret handling, auth/security change, or privacy-sensitive action occurred without explicit approval
- [ ] Risk log updated if risk changed

Notes:

-

## Release / Maintenance

- [ ] Docs updated if behavior/process changed
- [ ] Changelog updated if user-facing behavior changed
- [ ] Release notes updated if shipping
- [ ] Backlog updated for deferred work