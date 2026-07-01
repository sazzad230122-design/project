const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donorName: {
      type: String,
      required: [true, "Donor name is required"],
      trim: true,
    },

    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [1, "Amount must be greater than 0"],
      default: 0,
    },

    donationType: {
      type: String,
      trim: true,
      default: "General",
      enum: [
        "General",
        "Zakat",
        "Sadaqah",
        "Mosque Fund",
        "Construction",
        "Other",
      ],
    },
  },
  {
    timestamps: true,
  }
);

/* Optional index for faster sorting */
donationSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Donation", donationSchema);