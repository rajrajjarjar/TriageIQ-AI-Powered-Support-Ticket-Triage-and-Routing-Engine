TriageIQ: AI-Powered Support Ticket Triage and Routing Engine

AI-powered ticket triage system with embedding-based deduplication, RAG-generated replies, and an evaluation harness.

Short description (for the GitHub "About" box): AI-powered support ticket triage: LLM classification, embedding-based dedup, RAG suggested replies, human-in-the-loop feedback, and an eval harness.

Status: 🚧 In active development (see Roadmap)

What it does

Support teams drown in messy, repetitive tickets. TriageIQ takes raw incoming text and automatically:

Classifies it (billing, bug, outage, account access, feature request, ...)
Prioritizes it (P0 to P3) with a short written reason
Detects duplicates and groups near-identical tickets
Routes it to the right team
Suggests a reply grounded in similar, previously resolved tickets

A human agent stays in control: every AI decision can be corrected, and those corrections are saved as labeled data.

AI pipeline
Stage	Technique	Purpose
Classification and urgency	LLM with structured JSON output	Category, priority, entities, reasoning
Duplicate detection	Text embeddings + vector similarity search	Group related tickets, find similar past cases
Suggested replies	Retrieval-Augmented Generation (RAG) over resolved tickets	Draft answers grounded in real history
Baseline	TF-IDF + Logistic Regression	Compare against the LLM on accuracy, latency, and cost
Feedback loop	Human corrections stored as labels	Continuous improvement and a growing eval set
Evaluation	Precision / recall / F1, latency, cost per ticket	Measure whether the AI is actually good
Architecture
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

Tickets are processed asynchronously through a job queue, so the API stays fast and AI calls can be retried, rate-limited, and monitored independently.

Tech stack
Frontend: React (queue view, ticket detail, AI reasoning panel, analytics)
Backend: Node.js, Express
Queue: Redis, BullMQ
Database: MongoDB Atlas Vector Search or PostgreSQL + pgvector
AI: LLM API (structured output), text embeddings, RAG
ML baseline: Python (scikit-learn), optional FastAPI service
Stretch goal: custom C++ vector similarity index as a Node native addon, benchmarked against the database's search
Project structure
triageiq/
├── api/     # Express API, queue producers, auth
├── web/     # React dashboard
├── ml/      # Baseline model, embeddings, eval scripts
├── data/    # Datasets and the hand-labeled eval set
└── docs/    # Architecture notes and diagrams
Evaluation

Quality is measured, not assumed. A hand-labeled evaluation set is used to compare the LLM pipeline against the classical baseline.

Metric	LLM pipeline	TF-IDF baseline
Category accuracy	TBD	TBD
Priority F1	TBD	TBD
Duplicate detection precision	TBD	n/a
Avg latency per ticket	TBD	TBD
Cost per 1,000 tickets	TBD	TBD

Results will be filled in as each stage is completed.

Roadmap
[ ] Project scope, taxonomy, and labeled eval set
[ ] API skeleton, queue, and fake-ticket seeding
[ ] LLM classification with structured output
[ ] Embeddings and duplicate detection
[ ] RAG suggested replies
[ ] Human feedback loop
[ ] Evaluation harness and baseline comparison
[ ] Auth, rate limiting, logging, deployment
[ ] (Stretch) C++ vector index as a native addon
Getting started

Setup instructions will be added once the API skeleton is in place.

License

MIT