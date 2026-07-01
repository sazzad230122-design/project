const express = require("express");
const router = express.Router();

const {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getTotalExpenses
} = require("../controllers/expenseController");

router.get("/total", getTotalExpenses);

router.get("/", getExpenses);
router.post("/", createExpense);

router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

module.exports = router;