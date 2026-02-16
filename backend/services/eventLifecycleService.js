const Assignment = require("../models/Assignment");
const Event = require("../models/Event");

const updateEventLifecycle = async (eventId) => {
  const assignments = await Assignment.find({ event: eventId });

  if (!assignments.length) return;

  // Remove rejected vendors from active calculation
  const active = assignments.filter(a => a.status !== "rejected");

  const allAccepted =
    active.length > 0 &&
    active.every(a => ["accepted", "completed"].includes(a.status));

  const allCompleted = assignments.every(a =>
    ["completed", "rejected"].includes(a.status)
  );

  // move to scheduled when vendor assigned
  const event = await Event.findById(eventId);

  if (event.lifecycle === "draft") {
    await Event.findByIdAndUpdate(eventId, { lifecycle: "scheduled" });
  }

  // Rmove to ongoing
  if (allAccepted) {
    await Event.findByIdAndUpdate(eventId, { lifecycle: "ongoing" });
  }

  // move to completed
  if (allCompleted) {
    await Event.findByIdAndUpdate(eventId, { lifecycle: "completed" });
  }
};

module.exports = updateEventLifecycle;
