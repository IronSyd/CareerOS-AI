# ADR-0004: Separate Sourcing from OpenAI-Compatible Generation

## Status

Accepted

## Context

OpenAI-compatible providers are useful for model flexibility, but hosted web
search is not generally portable across providers.

## Decision

Use OpenAI web search for sourcing. Use OpenAI-compatible provider settings for
document intelligence, scoring, artifacts, and embeddings.

## Rationale

- Preserves reliable agentic sourcing.
- Keeps most model tasks configurable.
- Avoids pretending web-search tooling is provider-neutral.

## Trade-offs

- Sourcing has a stronger OpenAI dependency than other AI workflows.
- Tests must include seeded deterministic paths that do not need secrets.
