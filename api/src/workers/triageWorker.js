// -------------------------------------------------------
// Triage Worker — BullMQ consumer
// Picks up tickets from the queue and runs the AI pipeline:
//   1. Classify (category + priority)
//   2. Embed + duplicate detection
//   3. RAG suggested reply
//   4. Store results back in DB
// -------------------------------------------------------

// const { Worker } = require("bullmq");
// const config = require("../config");
// const { classifyTicket } = require("../services/classificationService");
// const { embed, findSimilar } = require("../services/embeddingService");
// const { suggestReply } = require("../services/ragService");

/*
const worker = new Worker(
  "triage",
  async (job) => {
    const ticket = job.data;
    console.log(`[Worker] Processing ticket ${ticket.id}`);

    // Step 1 — classify
    const classification = await classifyTicket(ticket.text);

    // Step 2 — embed + dedup
    const vector = await embed(ticket.text);
    const similar = await findSimilar(vector);

    // Step 3 — RAG reply
    const suggestedReply = await suggestReply(ticket.text, similar);

    // Step 4 — persist results
    // TODO: update ticket in DB with classification, similar, suggestedReply

    return { classification, similar: similar.length, suggestedReply };
  },
  { connection: config.redis }
);

worker.on("completed", (job) => console.log(`[Worker] Job ${job.id} done`));
worker.on("failed", (job, err) => console.error(`[Worker] Job ${job.id} failed`, err));
*/

console.log("[Worker] triageWorker stub loaded (uncomment when Redis is ready)");
