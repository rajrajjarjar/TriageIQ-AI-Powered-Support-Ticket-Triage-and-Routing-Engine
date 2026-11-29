// -------------------------------------------------------
// Ticket controller — thin layer between routes and services.
// Each handler will be fleshed out when the DB is wired up.
// -------------------------------------------------------

exports.createTicket = async (req, res, next) => {
  try {
    // TODO: validate body, enqueue for AI processing
    res.status(201).json({ message: "Ticket created (stub)", body: req.body });
  } catch (err) {
    next(err);
  }
};

exports.listTickets = async (_req, res, next) => {
  try {
    // TODO: query DB with filters, pagination
    res.json({ tickets: [] });
  } catch (err) {
    next(err);
  }
};

exports.getTicket = async (req, res, next) => {
  try {
    // TODO: fetch by id
    res.json({ ticket: null, id: req.params.id });
  } catch (err) {
    next(err);
  }
};

exports.updateTicket = async (req, res, next) => {
  try {
    // TODO: apply human corrections, store as labeled data
    res.json({ message: "Ticket updated (stub)", id: req.params.id });
  } catch (err) {
    next(err);
  }
};
