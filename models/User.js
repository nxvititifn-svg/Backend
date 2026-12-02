const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "სახელი სავალდებულოა"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "იმეილი სავალდებულოა"],
      unique: true,
      trim: true,
    },
    age: {
      type: Number,
      min: 0,
    },
    role: {
      type: String,
      default: "დეველოპერი",
    },
    skills: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
