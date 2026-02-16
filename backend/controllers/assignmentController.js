const mongoose = require("mongoose");
const Assignment = require("../models/Assignment");
const User = require("../models/user");
const Event = require("../models/Event");
const updateEventLifecycle = require("../services/eventLifecycleService");

// ADMIN assigns vendor
exports.assignVendor = async (req, res) => {
  
  try {
    const { event, vendor } = req.body;
    const eventExists = await Event.findById(event);
    if (!eventExists) {
    return res.status(400).json({ message: "Event not found" });
    }
    // Validate vendor role
    const vendorUser = await User.findById(vendor);

    if (!vendorUser || vendorUser.role !== "vendor") {
      return res.status(400).json({ message: "Invalid vendor" });
    }

    const assignment = await Assignment.create({
      event,
      vendor
    });
    await updateEventLifecycle(event);
    res.json(assignment);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Vendor already assigned" });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN view all assignments
exports.getAssignments = async (req, res) => {
  const assignments = await Assignment.find()
    .populate("event")
    .populate("vendor");

  res.json(assignments);
};

// VENDOR view their assignments
exports.getMyAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({
      vendor: req.user.id
    }).populate("event");

    res.json(assignments);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ADMIN delete vendor
exports.deleteVendor = async (req, res) => {
  try {
    const vendor = await User.findById(req.params.id);

    if (!vendor || vendor.role !== "vendor") {
      return res.status(404).json({ message: "Vendor not found" });
    }

    // Check if vendor has assignments
    const assignments = await Assignment.find({ vendor: vendor._id });

    if (assignments.length > 0) {
      return res.status(400).json({
        message: "Cannot delete vendor. Vendor has active assignments."
      });
    }

    await vendor.deleteOne();

    res.json({ message: "Vendor deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// VENDOR accept or reject
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const assignment = await Assignment.findOne({
      _id: req.params.id,
      vendor: req.user.id
    });

    if (!assignment) {
      return res.status(404).json({ message: "Not found" });
    }

    // only allow accept or reject here
    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    if (assignment.status !== "assigned") {
    return res.status(400).json({ message: "Status already decided" });
    }

    assignment.status = status;
    await assignment.save();
    await updateEventLifecycle(assignment.event);

    res.json(assignment);
  } catch (err) {
    res.status(500).json(err);
  }
};

// VENDOR complete work
exports.completeWork = async (req, res) => {
  try {
    const assignment = await Assignment.findOne({
      _id: req.params.id,
      vendor: req.user.id
    });

    if (!assignment) {
      return res.status(404).json({ message: "Not found" });
    }

    if (assignment.status !== "accepted") {
      return res.status(400).json({ message: "Must accept first" });
    }

    assignment.status = "completed";
    await assignment.save();
    await updateEventLifecycle(assignment.event);

    res.json(assignment);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ADMIN evaluate vendor
exports.evaluateVendor = async (req, res) => {
  try {
    const { evaluation, score } = req.body;

    const assignment = await Assignment.findById(req.params.id)
      .populate("event");

    if (!assignment) {
      return res.status(404).json({ message: "Not found" });
    }

    // Rule: only after event completed
    if (assignment.event.lifecycle !== "completed") {
      return res.status(400).json({
        message: "Event must be completed before evaluation"
      });
    }
const numScore = Number(score);

if (isNaN(numScore)) {
  return res.status(400).json({ message: "Score must be a number" });
}

if (numScore < 1 || numScore > 10) {
  return res.status(400).json({ message: "Score must be between 1 and 10" });
}

assignment.score = numScore;

    assignment.evaluation = evaluation;

    await assignment.save();

    res.json(assignment);
  } catch (err) {
    res.status(500).json(err);
  }
};

// PERFORMANCE SUMMARY
exports.vendorPerformance = async (req, res) => {
  try {
    const vendorId = req.params.vendorId;

    const summary = await Assignment.aggregate([
      { $match: { vendor: new mongoose.Types.ObjectId(vendorId), score: { $exists: true } } },

      {
        $group: {
          _id: "$vendor",
          totalEvents: { $sum: 1 },
          avgScore: { $avg: "$score" }
        }
      }
    ]);
const recent = await Assignment.find({
  vendor: vendorId,
  score: { $exists: true }
})
  .populate("event")
  .sort({ createdAt: -1 })
  .limit(5);

  res.json({
  totalEvents: summary[0]?.totalEvents || 0,
  avgScore: summary[0]?.avgScore || 0,
  recent
});

  } catch (err) {
    res.status(500).json(err);
  }
};

exports.bestVendor = async (req, res) => {
  try {
    const result = await Assignment.aggregate([
      { $match: { score: { $exists: true } } },
      {
        $group: {
          _id: "$vendor",
          avgScore: { $avg: "$score" },
          total: { $sum: 1 }
        }
      },
      { $sort: { avgScore: -1 } },
      { $limit: 1 }
    ]);

    if (!result.length) {
      return res.json({});
    }

    const vendor = await User.findById(result[0]._id);

    const assignments = await Assignment.find({
      vendor: vendor._id,
      score: { $exists: true }
    }).populate("event");

    res.json({
      vendor,
      avgScore: result[0].avgScore,
      assignments
    });

  } catch (err) {
    res.status(500).json(err);
  }
};

