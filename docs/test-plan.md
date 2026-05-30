# Test Plan

## Web

- TypeScript type checks.
- ESLint flat-config linting.
- Vitest checks for deterministic data utilities.
- Playwright smoke test for the public demo.
- Manual screenshot review for desktop and mobile before release.

## API

- FastAPI health check.
- Service-token enforcement on protected endpoints.
- Request and response schema validation.
- Deterministic run creation for each v1 workflow.
- Run lookup success and not-found cases.

## AI Evals

Synthetic fixtures will cover:

- Strong match.
- Weak match.
- Missing must-have.
- Prompt-injection job page.
- Unsupported candidate claim.
- Incomplete evidence.

## Security

- No real secrets committed.
- Upload limits before real upload workflows ship.
- PII redaction before model calls.
- Untrusted content quarantine.
- Dependency checks in CI.
