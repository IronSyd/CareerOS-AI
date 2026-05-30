# ADR-0001: Use a Monorepo

## Status

Accepted

## Context

CareerOS AI needs a polished web app, a separate AI service, shared contracts,
documentation, CI, and local infrastructure in one portfolio artifact.

## Decision

Use a monorepo with `apps/web`, `apps/api`, `packages/shared`, `docs`, `.github`,
and `infra`.

## Rationale

- Keeps the portfolio story coherent.
- Allows one CI workflow to validate product, API, docs, and contracts.
- Makes issue-to-PR delivery easy to inspect.

## Trade-offs

- Requires workspace tooling discipline.
- Service boundaries must be documented to avoid accidental coupling.
