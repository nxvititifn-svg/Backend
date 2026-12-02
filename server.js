require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const User = require("./models/User");
const Project = require("./models/Project");
const Skill = require("./models/Skill");
const createCrudRouter = require("./routes/crudRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// JSON body-ს წასაკითხად
app.use(express.json());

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
