const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true
  },
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  status: {
    type: String,
    enum: ["assigned", "accepted", "rejected", "completed"],
    default: "assigned"
  },
  evaluation: String,
  score: Number
}, { timestamps: true });

assignmentSchema.index({ event: 1, vendor: 1 }, { unique: true });

module.exports = mongoose.model("Assignment", assignmentSchema);
