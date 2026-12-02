const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      enum: ["frontend", "backend", "databases", "tools"],
      required: [true, "კატეგორია სავალდებულოა"],
    },
    name: {
      type: String,
      required: [true, "უნარის სახელი სავალდებულოა"],
      trim: true,
    },
    level: {
      type: String,
      enum: ["დამწყები", "საშუალო", "მაღალი"],
      default: "დამწყები",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
