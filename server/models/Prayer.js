const mongoose = require("mongoose");

const prayerSchema = new mongoose.Schema(
  {
    prayerName: {
      type: String,
      required: true
    },
    azanTime: {
      type: String,
      required: true
    },
    iqamahTime: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Prayer",
  prayerSchema
);