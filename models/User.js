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
      lowercase: true,
    },
    password: {
      type: String,
      select: false,
    },
    age: {
      type: Number,
      min: 0,
    },
    role: {
      type: String,
      default: "დეველოპერი",
    },
    level: {
      type: String,
      enum: ["junior", "senior"],
      default: "junior",
    },
    rank: {
      type: String,
      enum: ["user", "viewer", "admin"],
      default: "user",
    },
    skills: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        delete ret.password;
        return ret;
      },
    },
  }
);

function validateLevelAge(level, age) {
  if (age === undefined || age === null || age === "") return null;
  const numAge = Number(age);
  if (Number.isNaN(numAge)) {
    return "ასაკი უნდა იყოს რიცხვი";
  }
  if (level === "junior" && (numAge < 12 || numAge > 18)) {
    return "Junior-ის ასაკი უნდა იყოს 12-დან 18 წლამდე";
  }
  if (level === "senior" && numAge < 18) {
    return "Senior-ის ასაკი არ შეიძლება იყოს 18 წელზე ნაკლები";
  }
  return null;
}

module.exports = mongoose.model("User", userSchema);
module.exports.validateLevelAge = validateLevelAge;
