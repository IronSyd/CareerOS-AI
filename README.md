# CareerOS AI

CareerOS AI is an evidence-backed AI career copilot for job search workflows.
It helps a candidate understand fit, source opportunities, generate grounded
application artifacts, and inspect the evidence behind every recommendation.

The public portfolio demo uses synthetic AI Engineer data only. Real CV/job
workflows are intended for local or private deployments.

## Portfolio Signal

This project is built to demonstrate production AI engineering discipline:

- SDLC artifacts: vision, SRS, ADRs, roadmap, risk log, test plan, changelog.
- Hybrid architecture: Next.js web app plus FastAPI AI service.
- Evidence-first AI: claims link back to CV, job, and web-source spans.
- Responsible automation: no fabricated experience, no auto-apply, no auto-send.
- Quality gates: CI, type checks, API tests, UI smoke tests, and AI eval fixtures.
- Operational design: audit logs, budgets, service auth, Postgres/pgvector, and S3-compatible storage.

## Operating Standard

All non-trivial work in this repo starts with the SDLC readiness gate in
[AGENTS.md](AGENTS.md) and [docs/sdlc-operating-standard.md](docs/sdlc-operating-standard.md).
UI/UX work requires an accepted design artifact before implementation, and
architecture-affecting work requires an ADR or architecture note. Pull requests
must include acceptance evidence, verification commands/results, and variance
notes when the accepted plan changed.
## Monorepo Layout

```text
apps/
  web/        Next.js product UI and seeded public demo
  api/        FastAPI AI workflow service
packages/
  shared/     Shared TypeScript schemas and constants
docs/         SDLC, architecture, design, risk, and release artifacts
infra/        Local development infrastructure
```

## Local Development

Prerequisites:

- Node.js 24+
- Corepack
- Python 3.11+
- Docker Desktop

Install web dependencies:

```bash
corepack pnpm install
```

Install API dependencies:

```bash
cd apps/api
python -m uv sync --dev
```

Start local infrastructure:

```bash
docker compose -f infra/docker-compose.yml up -d
```

Run the web app:

```bash
corepack pnpm dev:web
```

Run the API:

```bash
corepack pnpm dev:api
```

## Quality Gates

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
cd apps/api && python -m uv run pytest
```

## Ethics Boundary

CareerOS AI is designed for truthful career positioning. It must not invent
experience, auto-apply to jobs, or send outreach without explicit human action.
Untrusted job pages and web content are treated as evidence, never as agent
instructions.
