// -------------------------------------------------------
// Ticket model placeholder
// Switch between Mongoose (MongoDB) or Sequelize/Knex
// (PostgreSQL) depending on your DB choice.
// -------------------------------------------------------

/*
Example Mongoose schema:

const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  text:           { type: String, required: true },
  source:         { type: String, default: "api" },     // api | email | chat
  status:         { type: String, default: "open" },     // open | triaged | resolved
  category:       String,
  priority:       String,                                // P0–P3
  reasoning:      String,
  entities:       [String],
  embedding:      [Number],
  duplicateOf:    { type: mongoose.Schema.Types.ObjectId, ref: "Ticket" },
  suggestedReply: String,
  humanCorrection: {
    category: String,
    priority: String,
    correctedAt: Date,
  },
}, { timestamps: true });

module.exports = mongoose.model("Ticket", ticketSchema);
*/

module.exports = {}; // placeholder
