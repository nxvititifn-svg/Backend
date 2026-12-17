require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const User = require("./models/User");
const Project = require("./models/Project");
const Skill = require("./models/Skill");
const createCrudRouter = require("./routes/crudRoutes");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const { ADMIN_EMAIL } = require("./middleware/authMiddleware");

const app = express();
const PORT = process.env.PORT || 3000;

// CORS-ის და JSON body-ს მხარდაჭერა
app.use(cors());
app.use(express.json());

// ================================
// საჯარო ავტორიზაციის მარშრუტები (Register / Login)
// ================================
app.use("/api/auth", authRoutes);
app.use("/auth", authRoutes);

// ================================
// დაცული მარშრუტები (JWT საჭიროა)
// ================================
app.get("/api/users", authMiddleware, async (req, res) => {
  try {
    const users = await User.find();
    const canSeeAll = req.user?.rank === "admin" || req.user?.rank === "viewer";

    const visibleUsers = canSeeAll
      ? users
      : users.map((u) => {
          const obj = u.toJSON();
          if (String(obj._id) === String(req.user.id)) {
            return obj;
          }
          return {
            _id: obj._id,
            name: obj.name,
            role: obj.role,
            level: obj.level,
            rank: obj.rank || "user",
            skills: obj.skills,
            createdAt: obj.createdAt,
            isPrivate: true,
          };
        });

    res.status(200).json({
      success: true,
      count: visibleUsers.length,
      data: visibleUsers,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "მომხმარებლების წამოღება ვერ მოხერხდა",
      error: err.message,
    });
  }
});

app.use("/users", authMiddleware, createCrudRouter(User, "მომხმარებელი", { writeAdminOnly: true }));
app.use("/projects", authMiddleware, createCrudRouter(Project, "პროექტი", { writeAdminOnly: true }));
app.use("/skills", authMiddleware, createCrudRouter(Skill, "უნარი", { writeAdminOnly: true }));

// 404 - Route ვერ მოიძებნა
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `მისამართი '${req.originalUrl}' ვერ მოიძებნა`,
  });
});

// ================================
// MongoDB-თან დაკავშირება და სერვერის გაშვება
// ================================
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB-თან კავშირი წარმატებულია!");
    await User.updateOne({ email: ADMIN_EMAIL }, { $set: { rank: "admin" } });
    app.listen(PORT, () => {
      console.log(`✅ სერვერი გაეშვა: http://localhost:${PORT}`);
      console.log(`\n🔐 ავტორიზაციის მარშრუტები (საჯარო):`);
      console.log(`   POST http://localhost:${PORT}/api/auth/register`);
      console.log(`   POST http://localhost:${PORT}/api/auth/login`);
      console.log(`\n📌 დაცული მარშრუტები (Authorization: Bearer <token>):`);
      console.log(`   GET  http://localhost:${PORT}/api/users`);
      console.log(`   CRUD http://localhost:${PORT}/users`);
      console.log(`   CRUD http://localhost:${PORT}/projects`);
      console.log(`   CRUD http://localhost:${PORT}/skills`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB-თან კავშირის შეცდომა:", err.message);
    process.exit(1);
  });
