// -------------------------------------------------------
// RAG Service
// Retrieval-Augmented Generation: given a new ticket,
// retrieve similar resolved tickets and use them as
// context for the LLM to draft a suggested reply.
// -------------------------------------------------------

/**
 * Generate a suggested reply grounded in similar resolved tickets.
 * @param {string} ticketText - The incoming ticket text
 * @param {Array<{text: string, resolution: string}>} context - Similar resolved tickets
 * @returns {Promise<string>} Suggested reply
 */
async function suggestReply(ticketText, context) {
  // TODO: build prompt with context, call LLM
  return "Suggested reply not yet implemented.";
}

module.exports = { suggestReply };
