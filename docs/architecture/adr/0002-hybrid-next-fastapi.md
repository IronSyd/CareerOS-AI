# ADR-0002: Use Next.js and FastAPI

## Status

Accepted

## Context

The product needs a production web experience and a credible AI service boundary.

## Decision

Use Next.js for `apps/web` and FastAPI for `apps/api`.

## Rationale

- Next.js supports a strong portfolio web experience and Vercel deployment.
- FastAPI provides a clear OpenAPI contract for AI workflows.
- The split demonstrates service design without overcomplicating v1.

## Trade-offs

- Two runtimes and dependency managers.
- Requires explicit API contracts and service authentication.
