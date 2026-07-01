const express = require("express");
const router = express.Router();

const {
  getPrayers,
  createPrayer,
  updatePrayer,
  deletePrayer
} = require("../controllers/prayerController");

router.get("/", getPrayers);
router.post("/", createPrayer);

router.put("/:id", updatePrayer);
router.delete("/:id", deletePrayer);

module.exports = router;