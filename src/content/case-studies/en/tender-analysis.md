---
title: AI analysis of public tenders for cleaning companies
key: tender-analysis
lang: en
order: 2
kicker: AI application · in development
summary: Cleaning companies lose hours reading public tenders. The application extracts the details that matter – and every extracted fact shows exactly where in the document it came from.
role: Architecture & full-stack development
period: '2026'
status: In development
stack: [FastAPI, PostgreSQL, pgvector, Next.js, Zitadel OIDC, Row-level security, IONOS AI Model Hub]
facts:
  - { value: '100%', label: 'of facts linked to their source' }
  - { value: 'RLS', label: 'tenant isolation in the database' }
  - { value: 'EU', label: 'models and data' }
---

## The problem

Public tenders for commercial cleaning often run to dozens of pages: service specifications, floor areas, intervals, deadlines, eligibility criteria. Bidders have to capture all of it quickly and **without mistakes** – one misread deadline or area loses the contract.

## Approach

- **Structured extraction with evidence:** the model doesn’t write a free-text summary; it fills fixed fields. Every value links to the passage it came from, so a human can verify it in seconds.
- **Measured accuracy:** an annotated question set is the benchmark; every change to prompts or models is measured against it before it ships.
- **Multi-tenant from day one:** login via Zitadel (OIDC), customer data separated directly in PostgreSQL with row-level security – not just in application code.
- **Data stays in the EU:** models via the IONOS AI Model Hub, vector search with pgvector in our own database.

## Status

The application is in active development. The architecture separates extraction, evaluation and UI, so new industries or document types can be added.

## What it shows

An LLM application only becomes useful when you don’t have to trust it blindly: citations, measurement and proper data isolation aren’t extras here – they’re the core.
