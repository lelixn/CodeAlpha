const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
} = require("../controllers/registrationController");

router.post("/", auth, registerForEvent);

router.get("/my", auth, getMyRegistrations);

router.delete("/:id", auth, cancelRegistration);

module.exports = router;