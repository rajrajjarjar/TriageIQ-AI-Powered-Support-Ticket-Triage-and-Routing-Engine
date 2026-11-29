const express = require("express");
const cors = require("cors");

const ticketRoutes = require("./routes/tickets");
const healthRoutes = require("./routes/health");
const { errorHandler } = require("./middleware/errorHandler");
const config = require("./config");

const app = express();

// --------------- Middleware ---------------
app.use(cors());
app.use(express.json());

// --------------- Routes ---------------
app.use("/api/health", healthRoutes);
app.use("/api/tickets", ticketRoutes);

// --------------- Error handler ---------------
app.use(errorHandler);

// --------------- Start ---------------
const PORT = config.port || 3001;
app.listen(PORT, () => {
  console.log(`[TriageIQ API] listening on http://localhost:${PORT}`);
});

module.exports = app;
