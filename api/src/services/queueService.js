// -------------------------------------------------------
// Queue Service — BullMQ producer
// Enqueues incoming tickets for async AI processing.
// -------------------------------------------------------

// const { Queue } = require("bullmq");
// const config = require("../config");

// const triageQueue = new Queue("triage", { connection: config.redis });

/**
 * Add a ticket to the triage queue.
 * @param {object} ticketData
 */
async function enqueueTicket(ticketData) {
  // TODO: await triageQueue.add("classify", ticketData);
  console.log("[Queue] enqueueTicket stub:", ticketData);
}

module.exports = { enqueueTicket };
