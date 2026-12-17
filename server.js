require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const User = require("./models/User");
const Project = require("./models/Project");
const Skill = require("./models/Skill");
const createCrudRouter = require("./routes/crudRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// CORS-ის და JSON body-ს მხარდაჭერა
app.use(cors());
app.use(express.json());

// ================================
// GET /api/users - React ფრონტენდისთვის
// ================================
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "მომხმარებლების წამოღება ვერ მოხერხდა",
      error: err.message,
    });
  }
});

// ================================
// 3 რესურსის CRUD მარშრუტები (MongoDB)
// ================================
app.use("/users", createCrudRouter(User, "მომხმარებელი"));
app.use("/projects", createCrudRouter(Project, "პროექტი"));
app.use("/skills", createCrudRouter(Skill, "უნარი"));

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
  .then(() => {
    console.log("✅ MongoDB-თან კავშირი წარმატებულია!");
    app.listen(PORT, () => {
      console.log(`✅ სერვერი გაეშვა: http://localhost:${PORT}`);
      console.log(`\n📌 მომხმარებლების მარშრუტები:`);
      console.log(`   GET/POST       http://localhost:${PORT}/users`);
      console.log(`   GET/PUT/PATCH/DELETE http://localhost:${PORT}/users/:id`);
      console.log(`\n📌 პროექტების მარშრუტები:`);
      console.log(`   GET/POST       http://localhost:${PORT}/projects`);
      console.log(`   GET/PUT/PATCH/DELETE http://localhost:${PORT}/projects/:id`);
      console.log(`\n📌 უნარების მარშრუტები:`);
      console.log(`   GET/POST       http://localhost:${PORT}/skills`);
      console.log(`   GET/PUT/PATCH/DELETE http://localhost:${PORT}/skills/:id`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB-თან კავშირის შეცდომა:", err.message);
    process.exit(1);
  });
