# TriageIQ Architecture

## System Overview

```
            +-----------+       +-------------+       +---------------+
 Ticket --> | Express   | ----> | Redis +     | ----> | AI Worker     |
            | API       |       | BullMQ queue|       | (LLM, embed,  |
            +-----------+       +-------------+       |  RAG)         |
                  ^                                   +-------+-------+
                  |                                           |
            +-----+------+                            +-------v-------+
            | React      | <------------------------- | Database +    |
            | Dashboard  |                            | Vector index  |
            +------------+                            +---------------+
```

## Request flow

1. **Ticket arrives** via `POST /api/tickets` (or ingested from email/chat in the future)
2. **API** validates the input, saves the ticket to the database with status `open`, and enqueues a job in BullMQ
3. **Worker** picks up the job and runs the AI pipeline:
   - **Classify**: LLM structured output → category, priority, entities, reasoning
   - **Embed**: generate a vector embedding of the ticket text
   - **Dedup**: find the top-k nearest neighbors; flag potential duplicates
   - **RAG reply**: retrieve similar *resolved* tickets, use them as context, generate a suggested reply
4. **Worker** writes results back to the database, updates status to `triaged`
5. **Dashboard** polls or subscribes to changes, displays the ticket with AI reasoning
6. **Human agent** reviews, optionally corrects the classification, and resolves the ticket
7. **Corrections** are stored as labeled data, growing the eval set over time

## Key design decisions

| Decision | Choice | Why |
|----------|--------|-----|
| Async processing | BullMQ over Redis | Keeps API latency low; retries and rate-limiting are built in |
| Vector search | MongoDB Atlas Vector Search or pgvector | Native to the DB, no extra infra |
| Structured LLM output | JSON mode / function calling | Guarantees parseable results |
| Eval-driven | Hand-labeled eval set | Measures real accuracy, not vibes |

## Data model (Ticket)

| Field | Type | Description |
|-------|------|-------------|
| `text` | string | Raw ticket text |
| `source` | string | Where it came from (api, email, chat) |
| `status` | string | open → processing → triaged → resolved |
| `category` | string | AI-assigned category |
| `priority` | string | P0–P3 |
| `reasoning` | string | LLM's explanation for the classification |
| `entities` | string[] | Extracted entities (product names, error codes, etc.) |
| `embedding` | number[] | Vector embedding of the text |
| `duplicateOf` | ObjectId | Link to the original if this is a duplicate |
| `suggestedReply` | string | RAG-generated draft reply |
| `humanCorrection` | object | `{ category, priority, correctedAt }` |
| `createdAt` | Date | Timestamp |
| `updatedAt` | Date | Timestamp |
