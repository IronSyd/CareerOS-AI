# Risk Log

| Risk | Impact | Mitigation | Status |
| --- | --- | --- | --- |
| Public visitors upload sensitive CV data | High | Public demo is seeded-only; real workflows are local/private mode | Open |
| Job pages contain prompt injection | High | Treat scraped content as untrusted evidence and extract facts into schemas | Open |
| AI fabricates candidate experience | High | Require evidence-linked claims and unsupported-claim warnings | Open |
| Hosted web search is not available on OpenAI-compatible providers | Medium | Use OpenAI specifically for sourcing; compatible providers for other tasks | Open |
| Agentic sourcing exceeds token/cost budgets | Medium | Store per-run budgets, tool-call limits, and usage metrics | Open |
| Scope expands beyond portfolio v1 | Medium | Keep milestones and issue acceptance criteria focused | Open |
| Deployment services differ from local Docker parity | Medium | Use vendor-neutral Postgres and S3-compatible contracts | Open |
| SDLC gates are skipped during agent-assisted work | High | Enforce readiness gates in AGENTS.md, issue templates, PR evidence, and global Codex defaults | Open |
