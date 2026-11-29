// -------------------------------------------------------
// Classification Service
// Calls the LLM with structured JSON output to classify
// a ticket into category, priority, entities, and reasoning.
// -------------------------------------------------------

/**
 * Classify a support ticket.
 * @param {string} text - Raw ticket text
 * @returns {Promise<{category: string, priority: string, entities: string[], reasoning: string}>}
 */
async function classifyTicket(text) {
  // TODO: implement LLM call with structured output
  return {
    category: "unknown",
    priority: "P3",
    entities: [],
    reasoning: "Not yet implemented",
  };
}

module.exports = { classifyTicket };
