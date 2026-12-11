---
title: Self-hosted RAG for company knowledge
key: company-rag
lang: en
order: 1
kicker: AI solution · Client projects
summary: A standardised RAG setup that lets employees ask their own documents questions in plain language – in German and English, with EU-hosted models, on the client’s own servers. Rolled out several times and in daily use.
role: Design, development, rollout & operations
period: since 2026
status: In use at several companies
stack: [AnythingLLM, IONOS AI Model Hub, Docker Compose, SFTP, Single sign-on, Bash]
facts:
  - { value: '4', label: 'production installations' }
  - { value: 'EU', label: 'models and data' }
  - { value: 'DE + EN', label: 'documents and questions' }
---

## The problem

Companies keep their knowledge in manuals, work instructions, contracts and minutes – scattered across drives and inboxes. New staff ask colleagues, experienced staff search for ages. And these documents can’t simply be sent to a US chatbot.

## Approach

Instead of building a one-off for every client, I built a **repeatable setup** that can be installed on a new server in days rather than weeks:

- **Retrieval-augmented generation:** answers come only from approved documents and cite their source – verifiable, not “the AI said so”.
- **EU-hosted models** via the IONOS AI Model Hub; documents and index stay on the client’s server.
- **Easy ingestion:** documents arrive via SFTP upload or single sign-on and are processed automatically.
- **Measure quality, don’t guess:** every installation ships with an evaluation question set to check that answers are still correct after an update.
- **A release and deploy script** rolls out new versions reproducibly to every server.

## Result

The setup now runs on **three client servers and the agency’s own server**. Employees ask things like “How do we handle a complaint?” and get an answer that points to the right work instruction.

## What I took away

The hard part is rarely the model – it’s everything around it: clean documents, access rights, a way to measure quality, and a rollout that works for the fourth client exactly as it did for the first.
