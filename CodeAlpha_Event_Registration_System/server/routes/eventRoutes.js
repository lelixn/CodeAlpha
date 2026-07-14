const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getOrganizerStats,
} = require("../controllers/eventController");

router.get("/", getAllEvents);

router.get("/organizer/stats", auth, getOrganizerStats);

router.get("/:id", getEventById);

router.post("/", auth, createEvent);

router.put("/:id", auth, updateEvent);

router.delete("/:id", auth, deleteEvent);

module.exports = router;