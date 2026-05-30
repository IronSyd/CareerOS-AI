# ADR-0003: Use PostgreSQL, pgvector, and S3-Compatible Storage

## Status

Accepted

## Context

CareerOS AI needs structured records, retrieval, audit logs, and binary storage
for private-mode CVs and generated artifacts.

## Decision

Use vendor-neutral PostgreSQL with `pgvector` for metadata and retrieval, plus
S3-compatible object storage for binaries.

## Rationale

- PostgreSQL is production-realistic and portable.
- `pgvector` keeps retrieval close to relational evidence data.
- S3-compatible storage avoids locking the project to one provider.

## Trade-offs

- Local development needs Docker services.
- Production deployment still requires provider-specific credentials.
