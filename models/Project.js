const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "სათაური სავალდებულოა"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "აღწერა სავალდებულოა"],
      trim: true,
    },
    techStack: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["დაგეგმილი", "მიმდინარე", "დასრულებული"],
      default: "დაგეგმილი",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
