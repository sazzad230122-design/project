const express = require("express");
const router = express.Router();

const {
  getDonations,
  createDonation,
  updateDonation,
  deleteDonation,
  getTotalDonations,
} = require("../controllers/donationController");

const { protect, authorize } = require("../middleware/authMiddleware");

/* ALL PROTECTED */
router.get("/", protect, getDonations);
router.get("/total", protect, getTotalDonations);
router.post("/", protect, createDonation);
router.put("/:id", protect, authorize("admin"), updateDonation);
router.delete("/:id", protect, authorize("admin"), deleteDonation);

module.exports = router;