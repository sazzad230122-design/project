const User = require("../models/User");
const Prayer = require("../models/Prayer");
const Donation = require("../models/Donation");
const Expense = require("../models/Expense");

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalPrayers = await Prayer.countDocuments();

    const donations = await Donation.find();
    const expenses = await Expense.find();

    const totalDonations = donations.reduce(
      (sum, donation) => sum + donation.amount,
      0
    );

    const totalExpenses = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    const balance = totalDonations - totalExpenses;

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalPrayers,
        totalDonations,
        totalExpenses,
        balance
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getDashboardStats
};