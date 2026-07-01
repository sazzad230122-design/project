const Donation = require("../models/Donation");

/* ================= GET ALL DONATIONS ================= */
exports.getDonations = async (req, res) => {
  try {
    const data = await Donation.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("Get Donations Error:", err);
    res.status(500).json({
      success: false,
      message: "Get failed",
    });
  }
};

/* ================= CREATE DONATION ================= */
exports.createDonation = async (req, res) => {
  try {
    const io = req.app.get("io");

    const { donorName, amount, donationType } = req.body;

    const newDonation = await Donation.create({
      donorName,
      amount: Number(amount) || 0,
      donationType,
    });

    // Real-time update
    io.emit("donationUpdated");

    // Notification
    io.emit("notification", {
      title: "New Donation 💰",
      message: `${donorName} donated ${amount}৳`,
    });

    res.status(201).json({
      success: true,
      data: newDonation,
    });
  } catch (err) {
    console.error("Create Donation Error:", err);

    res.status(500).json({
      success: false,
      message: "Create failed",
    });
  }
};

/* ================= UPDATE DONATION ================= */
exports.updateDonation = async (req, res) => {
  try {
    const io = req.app.get("io");

    const updated = await Donation.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        amount: Number(req.body.amount) || 0,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Donation not found",
      });
    }

    // Real-time update
    io.emit("donationUpdated");

    io.emit("notification", {
      title: "Donation Updated ✏️",
      message: `${updated.donorName}'s donation was updated`,
    });

    res.json({
      success: true,
      data: updated,
    });
  } catch (err) {
    console.error("Update Donation Error:", err);

    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
};

/* ================= DELETE DONATION ================= */
exports.deleteDonation = async (req, res) => {
  try {
    const io = req.app.get("io");

    const deleted = await Donation.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Donation not found",
      });
    }

    // Real-time update
    io.emit("donationUpdated");

    io.emit("notification", {
      title: "Donation Deleted 🗑️",
      message: `${deleted.donorName}'s donation was deleted`,
    });

    res.json({
      success: true,
      message: "Donation deleted successfully",
    });
  } catch (err) {
    console.error("Delete Donation Error:", err);

    res.status(500).json({
      success: false,
      message: "Delete failed",
    });
  }
};

/* ================= TOTAL DONATIONS ================= */
exports.getTotalDonations = async (req, res) => {
  try {
    const result = await Donation.aggregate([
      {
        $group: {
          _id: null,
          total: {
            $sum: "$amount",
          },
        },
      },
    ]);

    res.json({
      success: true,
      total: result[0]?.total || 0,
    });
  } catch (err) {
    console.error("Total Donation Error:", err);

    res.status(500).json({
      success: false,
      message: "Failed to get total donations",
    });
  }
};