const express = require("express");
const { assignVendor, getAssignments } = require("../controllers/assignmentController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { vendorOnly } = require("../middleware/authMiddleware");
const {
  getMyAssignments,
  updateStatus,
  completeWork,
  evaluateVendor,
  vendorPerformance,
  bestVendor
} = require("../controllers/assignmentController");

const router = express.Router();

router.post("/", protect, adminOnly, assignVendor);
router.get("/", protect, adminOnly, getAssignments);

// Vendor routes
router.get("/my", protect, vendorOnly, getMyAssignments);
router.put("/:id/status", protect, vendorOnly, updateStatus);
router.put("/:id/complete", protect, vendorOnly, completeWork);
router.put("/:id/evaluate", protect, adminOnly, evaluateVendor);
router.get("/performance/:vendorId", protect, adminOnly, vendorPerformance);
router.get("/best-vendor", protect, adminOnly, bestVendor);




module.exports = router;
