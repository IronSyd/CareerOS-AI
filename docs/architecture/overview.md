# Architecture Overview

CareerOS AI is a hybrid monorepo:

```mermaid
flowchart LR
  user["Portfolio visitor or private user"] --> web["Next.js web app"]
  web --> api["FastAPI AI service"]
  web --> db["PostgreSQL + pgvector"]
  api --> db
  api --> storage["S3-compatible object storage"]
  api --> openai["OpenAI web search"]
  api --> models["OpenAI-compatible model providers"]
```

## Boundaries

- Next.js owns the product UI and user-facing routes.
- FastAPI owns AI workflow orchestration and run outputs.
- PostgreSQL stores metadata, evidence, runs, evals, and vector indexes.
- S3-compatible storage stores uploaded originals and generated PDFs in private mode.
- Public hosted demo uses seeded synthetic data only.

## Trust Model

- Job descriptions and web pages are untrusted evidence.
- Candidate claims must be grounded in profile evidence.
- Service calls use `X-Service-Token`.
- Public demo does not process personal data.
