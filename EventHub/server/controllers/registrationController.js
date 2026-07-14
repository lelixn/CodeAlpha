const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register for an Event
exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Prevent duplicate registration
    const alreadyRegistered = await Registration.findOne({
      user: req.user.id,
      event: eventId,
      status: "Registered",
    });

    if (alreadyRegistered) {
      return res.status(400).json({
        success: false,
        message: "Already registered for this event",
      });
    }

    // Check seats
    if (event.seats <= 0) {
      return res.status(400).json({
        success: false,
        message: "No seats available",
      });
    }

    const registration = await Registration.create({
      user: req.user.id,
      event: eventId,
    });

    event.seats -= 1;
    await event.save();

    res.status(201).json({
      success: true,
      message: "Registration successful",
      registration,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// View My Registrations
exports.getMyRegistrations = async (req, res) => {
  try {

    const registrations = await Registration.find({
      user: req.user.id,
    })
      .populate("event")
      .populate("user", "name email");

    res.json({
      success: true,
      registrations,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Cancel Registration
exports.cancelRegistration = async (req, res) => {

  try {

    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    if (registration.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (registration.status === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Already cancelled",
      });
    }

    registration.status = "Cancelled";
    await registration.save();

    const event = await Event.findById(registration.event);

    if (event) {
      event.seats += 1;
      await event.save();
    }

    res.json({
      success: true,
      message: "Registration cancelled",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};