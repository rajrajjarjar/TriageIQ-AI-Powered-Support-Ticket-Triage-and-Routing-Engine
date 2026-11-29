require("dotenv").config();

module.exports = {
  port: process.env.PORT || 3001,

  // MongoDB / PostgreSQL
  dbUri: process.env.DATABASE_URL || "mongodb://localhost:27017/triageiq",

  // Redis (BullMQ)
  redis: {
    host: process.env.REDIS_HOST || "127.0.0.1",
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
  },

  // LLM / Embeddings
  llm: {
    apiKey: process.env.LLM_API_KEY || "",
    model: process.env.LLM_MODEL || "gpt-4o-mini",
  },

  // Embeddings
  embedding: {
    apiKey: process.env.EMBEDDING_API_KEY || "",
    model: process.env.EMBEDDING_MODEL || "text-embedding-3-small",
  },
};
