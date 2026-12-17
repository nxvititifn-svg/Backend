const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { validateLevelAge } = require("../models/User");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "dev_fallback_jwt_secret";
const { ADMIN_EMAIL } = require("../middleware/authMiddleware");

function signToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role, rank: user.rank },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// POST /register - ახალი მომხმარებლის რეგისტრაცია
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, age, role, level, skills } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "სახელი, იმეილი და პაროლი სავალდებულოა",
      });
    }

    const levelAgeError = validateLevelAge(level || "junior", age);
    if (levelAgeError) {
      return res.status(400).json({
        success: false,
        message: levelAgeError,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "ამ იმეილით მომხმარებელი უკვე არსებობს",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const rank = normalizedEmail === ADMIN_EMAIL ? "admin" : "user";

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      age,
      role,
      level: level || "junior",
      rank,
      skills,
    });

    const token = signToken(user);

    res.status(201).json({
      success: true,
      message: "რეგისტრაცია წარმატებულია",
      token,
      user: user.toJSON(),
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "რეგისტრაციის შეცდომა",
      error: err.message,
    });
  }
});

// POST /login - მომხმარებლის ავტორიზაცია
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "იმეილი და პაროლი სავალდებულოა",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+password");

    if (!user || !user.password) {
      return res.status(401).json({
        success: false,
        message: "იმეილი ან პაროლი არასწორია",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "იმეილი ან პაროლი არასწორია",
      });
    }

    if (normalizedEmail === ADMIN_EMAIL && user.rank !== "admin") {
      user.rank = "admin";
      await user.save();
    }

    const token = signToken(user);

    res.status(200).json({
      success: true,
      message: "ავტორიზაცია წარმატებულია",
      token,
      user: user.toJSON(),
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "ავტორიზაციის შეცდომა",
      error: err.message,
    });
  }
});

module.exports = router;
