# TriageIQ — Build Plan

> Step-by-step plan to go from empty repo to a working AI-powered ticket triage system.
> Each phase builds on the last. Ship something small, verify it works, then layer on complexity.

---

## Phase 1: Foundation (Week 1–2)

**Goal:** A running API that can accept tickets and store them, with fake data to work with.

### 1.1 — Define the ticket taxonomy
- [ ] Finalize the list of **categories**: billing, bug, outage, account_access, feature_request, general
- [ ] Finalize **priority levels**: P0 (critical) → P3 (low)
- [ ] Write 5–10 example tickets per category by hand (these become your first eval set)
- [ ] Save them in `data/labeled/` as a CSV: `text, category, priority`

### 1.2 — Set up the database
- [ ] Pick MongoDB Atlas (free tier has vector search built in) **or** PostgreSQL + pgvector
- [ ] Create the Ticket model/schema (see `api/src/models/Ticket.js` for the draft)
- [ ] Write a simple seed script that inserts the hand-written tickets into the DB

### 1.3 — Wire up the Express API
- [ ] `npm install` the core deps: `express`, `cors`, `dotenv`, `mongoose` (or `pg`/`knex`)
- [ ] Implement the CRUD routes for real (replace the stubs in the controller)
- [ ] Test with Postman / curl: create a ticket, list tickets, get by ID
- [ ] Add basic input validation (e.g., `text` is required, max length)

### 1.4 — Seed data generator
- [ ] Run `python ml/scripts/generate_synthetic_tickets.py` to create 50+ synthetic tickets
- [ ] Write a Node script (`api/src/scripts/seed.js`) that reads the JSON and bulk-inserts into the DB
- [ ] Verify: `GET /api/tickets` returns seeded data

**Checkpoint:** You have a working REST API with real data in a real database. ✅

---

## Phase 2: Queue + Worker Skeleton (Week 2–3)

**Goal:** Tickets flow through an async queue so the API stays fast.

### 2.1 — Set up Redis + BullMQ
- [ ] Install Redis locally (or use Docker: `docker run -d -p 6379:6379 redis`)
- [ ] `npm install bullmq ioredis`
- [ ] Create the producer in `queueService.js` — enqueue on ticket creation
- [ ] Create the consumer in `triageWorker.js` — for now just log the ticket and mark it "triaged"

### 2.2 — End-to-end queue flow
- [ ] POST a ticket → it's saved to DB → enqueued → worker picks it up → updates status to "triaged"
- [ ] Add a `status` field to the ticket model: `open → processing → triaged → resolved`
- [ ] Add BullMQ dashboard (optional, `bull-board`) for visibility

**Checkpoint:** Async pipeline is proven. The worker is a stub that will be filled with AI next. ✅

---

## Phase 3: LLM Classification (Week 3–4)

**Goal:** The worker calls an LLM to classify tickets with structured JSON output.

### 3.1 — Implement the classification service
- [ ] Pick your LLM API (OpenAI, Gemini, etc.) and install the SDK
- [ ] Write the prompt: given a ticket, return `{ category, priority, entities, reasoning }` as JSON
- [ ] Use **structured output** / function calling to guarantee valid JSON
- [ ] Add retry logic + timeout (LLM calls fail sometimes)

### 3.2 — Integrate into the worker
- [ ] Worker calls `classifyTicket(ticket.text)` and saves the result to the DB
- [ ] Test with 10+ tickets — manually check if the classifications make sense
- [ ] Log latency and token usage per call

### 3.3 — Start the eval set
- [ ] Run the LLM on your hand-labeled eval set
- [ ] Compute accuracy per category — just a simple script, doesn't need to be fancy yet
- [ ] Record results in the README evaluation table

**Checkpoint:** Tickets are automatically classified. You have numbers on accuracy. ✅

---

## Phase 4: Embeddings + Duplicate Detection (Week 4–5)

**Goal:** Every ticket gets an embedding vector; similar tickets are grouped.

### 4.1 — Embedding pipeline
- [ ] Call the embedding API for each ticket in the worker
- [ ] Store the vector in the DB (MongoDB Atlas Vector Search or pgvector column)
- [ ] Build an index for fast similarity search

### 4.2 — Duplicate detection
- [ ] After embedding a new ticket, search for top-5 nearest neighbors
- [ ] If similarity > threshold (e.g., 0.92), mark as potential duplicate
- [ ] Add a `duplicateOf` field and a `similarTickets` array to the ticket model
- [ ] API: `GET /api/tickets/:id` now includes similar tickets

### 4.3 — Measure dedup quality
- [ ] Create a few intentional duplicate pairs in the eval set
- [ ] Measure precision: of tickets flagged as dupes, how many actually are?

**Checkpoint:** Near-identical tickets are grouped. API exposes similarity data. ✅

---

## Phase 5: RAG Suggested Replies (Week 5–6)

**Goal:** Given a new ticket, retrieve similar *resolved* tickets and draft a reply.

### 5.1 — RAG retrieval
- [ ] Query the vector index for the top-k most similar **resolved** tickets
- [ ] Pull their resolution text as context

### 5.2 — Reply generation
- [ ] Build a prompt: "Given these similar resolved tickets and their resolutions, draft a reply for the new ticket"
- [ ] Call the LLM with this context
- [ ] Store the suggested reply on the ticket

### 5.3 — Quality check
- [ ] Manually review 10+ suggested replies — are they grounded in the retrieved context?
- [ ] Spot-check for hallucination (reply claims something not in the context)

**Checkpoint:** Every triaged ticket has a suggested reply the agent can use or edit. ✅

---

## Phase 6: React Dashboard (Week 6–8)

**Goal:** A usable frontend to view, triage, and correct tickets.

### 6.1 — Initialize the React app
- [ ] `cd web && npm create vite@latest . -- --template react`
- [ ] Install axios (or use fetch), react-router, and a UI library (e.g., shadcn/ui, Tailwind)

### 6.2 — Core pages
- [ ] **Queue view** (`/`): table of tickets with status, category, priority, timestamps. Sortable + filterable.
- [ ] **Ticket detail** (`/tickets/:id`): full ticket text, AI classification with reasoning, similar tickets, suggested reply
- [ ] **Human correction form**: dropdowns to override category/priority, text field for notes

### 6.3 — Analytics page
- [ ] Category distribution (bar chart)
- [ ] Priority breakdown (pie chart)
- [ ] Triage volume over time (line chart)
- [ ] Use a charting library like Recharts or Chart.js

**Checkpoint:** You can visually triage tickets and see the AI's reasoning. ✅

---

## Phase 7: Feedback Loop (Week 8–9)

**Goal:** Human corrections are saved and can be used to improve the AI.

### 7.1 — Feedback API
- [ ] `POST /api/tickets/:id/feedback` — accepts corrected category, priority, and notes
- [ ] Store corrections in a `humanCorrection` sub-document with timestamps
- [ ] Corrections automatically become new labeled data in the eval set

### 7.2 — Feedback dashboard
- [ ] Show correction rate: % of tickets where the human changed the AI's answer
- [ ] Show accuracy trend over time (is the AI getting better?)

### 7.3 — Export labeled data
- [ ] Script to export all human-corrected tickets as a CSV for retraining / eval

**Checkpoint:** A closed loop — AI triages, humans correct, corrections improve eval. ✅

---

## Phase 8: Evaluation Harness + Baseline (Week 9–10)

**Goal:** Rigorously compare the LLM pipeline against a classical ML baseline.

### 8.1 — Train the baseline
- [ ] Use `ml/baseline/train.py` to train TF-IDF + Logistic Regression on the labeled data
- [ ] Save the model with joblib
- [ ] Optionally wrap it in a FastAPI service

### 8.2 — Run the eval harness
- [ ] `ml/eval/evaluate.py`: run both models on the eval set
- [ ] Compute: accuracy, precision, recall, F1 (per category and overall)
- [ ] Measure latency per ticket (LLM vs baseline)
- [ ] Estimate cost per 1,000 tickets (LLM API cost vs ~free baseline)

### 8.3 — Fill in the README table
- [ ] Update the evaluation table in `README.md` with real numbers

**Checkpoint:** You have hard numbers proving (or disproving) the value of the LLM. ✅

---

## Phase 9: Hardening (Week 10–11)

**Goal:** Make it production-ready.

- [ ] **Auth**: API key or JWT auth on the API
- [ ] **Rate limiting**: express-rate-limit on ticket creation
- [ ] **Logging**: structured logging with pino or winston
- [ ] **Error handling**: graceful retries in the worker, dead-letter queue for failed jobs
- [ ] **Environment config**: separate `.env.development` / `.env.production`
- [ ] **Docker Compose**: API + Redis + DB in one `docker-compose.yml`
- [ ] **CI**: GitHub Actions to lint + test on push

---

## Phase 10 (Stretch): C++ Vector Index

**Goal:** Build a custom vector similarity index as a Node.js native addon and benchmark it.

- [ ] Implement brute-force cosine similarity in C++
- [ ] Compile as a Node native addon (node-addon-api / N-API)
- [ ] Benchmark vs MongoDB Atlas Vector Search / pgvector on 10k+ vectors
- [ ] If faster, plug it into the embedding service as an alternative backend

---

## Suggested order for your first coding session

1. Finalize the taxonomy — write those 5–10 example tickets by hand
2. `cd api && npm install express cors dotenv mongoose`
3. Fill in the real CRUD logic in `ticketController.js`
4. Connect to a local MongoDB (or Atlas free tier)
5. Run `node src/index.js`, POST a ticket with curl, see it in the DB

That's your first win. Everything after builds on that foundation.
