const express = require("express");
const {
  assignVendor,
  getAssignments,
  getMyAssignments,
  updateStatus,
  completeWork,
  evaluateVendor,
  vendorPerformance,
  bestVendor,
  deleteVendor
} = require("../controllers/assignmentController");

const { protect, adminOnly, vendorOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, adminOnly, assignVendor);
router.get("/", protect, adminOnly, getAssignments);
router.put("/:id/evaluate", protect, adminOnly, evaluateVendor);
router.get("/performance/:vendorId", protect, adminOnly, vendorPerformance);
router.get("/best-vendor", protect, adminOnly, bestVendor);
router.delete("/:id", protect, adminOnly, deleteVendor);

router.get("/my", protect, vendorOnly, getMyAssignments);
router.put("/:id/status", protect, vendorOnly, updateStatus);
router.put("/:id/complete", protect, vendorOnly, completeWork);

module.exports = router;
