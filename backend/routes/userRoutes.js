const express = require("express");
const User = require("../models/user");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/vendors", protect, adminOnly, async (req, res) => {
  const vendors = await User.find({ role: "vendor" });
  res.json(vendors);
});

module.exports = router;
