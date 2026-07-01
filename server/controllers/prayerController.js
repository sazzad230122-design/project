const Prayer = require("../models/Prayer");

// Get All Prayers
const getPrayers = async (req, res) => {
  try {
    const prayers = await Prayer.find();

    res.status(200).json({
      success: true,
      count: prayers.length,
      data: prayers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create Prayer
const createPrayer = async (req, res) => {
  try {
    const prayer = await Prayer.create(req.body);

    res.status(201).json({
      success: true,
      data: prayer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Prayer
const updatePrayer = async (req, res) => {
  try {
    const prayer = await Prayer.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!prayer) {
      return res.status(404).json({
        success: false,
        message: "Prayer not found"
      });
    }

    res.status(200).json({
      success: true,
      data: prayer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Prayer
const deletePrayer = async (req, res) => {
  try {
    const prayer = await Prayer.findByIdAndDelete(
      req.params.id
    );

    if (!prayer) {
      return res.status(404).json({
        success: false,
        message: "Prayer not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Prayer deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getPrayers,
  createPrayer,
  updatePrayer,
  deletePrayer
};