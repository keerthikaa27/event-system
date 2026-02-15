const express = require("express");
const { createEvent, getEvents, updateEventStatus } = require("../controllers/eventController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, adminOnly, createEvent);
router.get("/", protect, adminOnly, getEvents);
router.put("/:id/status", protect, adminOnly, updateEventStatus);


module.exports = router;
