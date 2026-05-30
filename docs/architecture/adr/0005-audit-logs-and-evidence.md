# ADR-0005: Store Audit Logs and Structured Evidence

## Status

Accepted

## Context

The product's trust claim depends on showing why the AI recommended a job or
artifact, not just the final answer.

## Decision

Store structured evidence items and AI run audit metadata for every workflow.

## Rationale

- Makes recommendations inspectable.
- Enables AI evals and regression analysis.
- Demonstrates production AI engineering maturity.

## Trade-offs

- More schema and UI complexity.
- Requires careful privacy handling for private-mode data.
