const Event = require("../models/Event");
const Assignment = require("../models/Assignment");


// CREATE EVENT
exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create({
      ...req.body,
      createdBy: req.user.id
    });

    res.json(event);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET ALL EVENTS
exports.getEvents = async (req, res) => {
  const events = await Event.find().populate("createdBy");
  res.json(events);
};


// UPDATE EVENT STATUS
exports.updateEventStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const eventId = req.params.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const validTransitions = {
  draft: ["scheduled"],
  scheduled: ["ongoing"],
  ongoing: ["completed"]
};

if (
  event.lifecycle !== status &&
  !validTransitions[event.lifecycle]?.includes(status)
) {
  return res.status(400).json({ message: "Invalid lifecycle transition" });
}


    // Rule: cannot complete event unless vendors finished
    if (status === "completed") {
      const pending = await Assignment.find({
        event: eventId,
        status: { $nin: ["completed", "rejected"] }
      });

      if (pending.length > 0) {
        return res.status(400).json({
          message: "All vendors must finish before event completion"
        });
      }
    }

    event.lifecycle = status;
    await event.save();

    res.json(event);
  } catch (err) {
    res.status(500).json(err);
  }
};
