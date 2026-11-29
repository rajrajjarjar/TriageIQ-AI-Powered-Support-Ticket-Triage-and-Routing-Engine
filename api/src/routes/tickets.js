const { Router } = require("express");
const ctrl = require("../controllers/ticketController");

const router = Router();

router.post("/", ctrl.createTicket);       // Submit a new ticket
router.get("/", ctrl.listTickets);         // List / filter tickets
router.get("/:id", ctrl.getTicket);        // Single ticket detail
router.patch("/:id", ctrl.updateTicket);   // Human correction / feedback
// TODO: POST /:id/feedback — dedicated feedback endpoint

module.exports = router;
