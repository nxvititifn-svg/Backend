const express = require("express");

const app = express();
const PORT = 3000;

// JSON body-ს წასაკითხად
app.use(express.json());

// ================================
// მონაცემები
// ================================

let user = {
  id: 1,
  name: "ლუკა მამულაშვილი",
  email: "luka@example.com",
  age: 25,
  role: "ფულ-სტეკ დეველოპერი",
  skills: ["JavaScript", "Node.js", "Express.js", "React"],
};

let projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "სრულფასოვანი ონლაინ მაღაზია React და Node.js-ით",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    status: "დასრულებული",
  },
  {
    id: 2,
    title: "Task Manager App",
    description: "დავალებების მართვის სისტემა drag-and-drop ფუნქციონალით",
    techStack: ["Vue.js", "Express", "PostgreSQL"],
    status: "მიმდინარე",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "ამინდის საინფორმაციო დაფა OpenWeather API-ით",
    techStack: ["React", "OpenWeather API", "Chart.js"],
    status: "დასრულებული",
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "ბლოგ პლატფორმა მომხმარებლების ავტორიზაციით",
    techStack: ["Next.js", "Node.js", "MySQL"],
    status: "დაგეგმილი",
  },
];

let skillsData = {
  frontend: [
    { name: "HTML", level: "მაღალი" },
    { name: "CSS", level: "მაღალი" },
    { name: "JavaScript", level: "მაღალი" },
    { name: "React", level: "საშუალო" },
  ],
  backend: [
    { name: "Node.js", level: "საშუალო" },
    { name: "Express.js", level: "საშუალო" },
    { name: "Python", level: "დამწყები" },
  ],
  databases: [
    { name: "MongoDB", level: "საშუალო" },
    { name: "PostgreSQL", level: "დამწყები" },
    { name: "MySQL", level: "დამწყები" },
  ],
  tools: ["Git", "GitHub", "VS Code", "Postman", "Docker"],
};

// ================================================
//  USER - CRUD
// ================================================

// GET - მომხმარებლის წაკითხვა
app.get("/user", (req, res) => {
  res.status(200).json({
    success: true,
    message: "მომხმარებლის ინფორმაცია წარმატებით მოიძებნა",
    data: user,
  });
});

// POST - მომხმარებლის შექმნა
app.post("/user", (req, res) => {
  const { name, email, age, role, skills } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "სახელი და იმეილი სავალდებულოა",
    });
  }

  user = { id: 1, name, email, age, role, skills: skills || [] };

  res.status(201).json({
    success: true,
    message: "მომხმარებელი წარმატებით შეიქმნა",
    data: user,
  });
});

// PUT - მომხმარებლის სრული განახლება
app.put("/user", (req, res) => {
  const { name, email, age, role, skills } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "სახელი და იმეილი სავალდებულოა",
    });
  }

  user = { id: user.id, name, email, age, role, skills: skills || [] };

  res.status(200).json({
    success: true,
    message: "მომხმარებელი წარმატებით განახლდა",
    data: user,
  });
});

// PATCH - მომხმარებლის ნაწილობრივი განახლება
app.patch("/user", (req, res) => {
  user = { ...user, ...req.body };

  res.status(200).json({
    success: true,
    message: "მომხმარებელი წარმატებით განახლდა (ნაწილობრივ)",
    data: user,
  });
});

// DELETE - მომხმარებლის წაშლა
app.delete("/user", (req, res) => {
  user = null;

  res.status(200).json({
    success: true,
    message: "მომხმარებელი წარმატებით წაიშალა",
  });
});

// ================================================
//  PROJECTS - CRUD
// ================================================

// GET - ყველა პროექტის წაკითხვა
app.get("/projects", (req, res) => {
  res.status(200).json({
    success: true,
    message: "პროექტები წარმატებით ჩაიტვირთა",
    count: projects.length,
    data: projects,
  });
});

// GET - ერთი პროექტის წაკითხვა ID-ით
app.get("/projects/:id", (req, res) => {
  const project = projects.find((p) => p.id === parseInt(req.params.id));

  if (!project) {
    return res.status(404).json({
      success: false,
      message: "პროექტი ვერ მოიძებნა",
    });
  }

  res.status(200).json({
    success: true,
    data: project,
  });
});

// POST - ახალი პროექტის დამატება
app.post("/projects", (req, res) => {
  const { title, description, techStack, status } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      success: false,
      message: "სათაური და აღწერა სავალდებულოა",
    });
  }

  const newProject = {
    id: projects.length + 1,
    title,
    description,
    techStack: techStack || [],
    status: status || "დაგეგმილი",
  };

  projects.push(newProject);

  res.status(201).json({
    success: true,
    message: "პროექტი წარმატებით დაემატა",
    data: newProject,
  });
});

// PUT - პროექტის სრული განახლება ID-ით
app.put("/projects/:id", (req, res) => {
  const index = projects.findIndex((p) => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "პროექტი ვერ მოიძებნა",
    });
  }

  const { title, description, techStack, status } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      success: false,
      message: "სათაური და აღწერა სავალდებულოა",
    });
  }

  projects[index] = {
    id: projects[index].id,
    title,
    description,
    techStack: techStack || [],
    status: status || "დაგეგმილი",
  };

  res.status(200).json({
    success: true,
    message: "პროექტი წარმატებით განახლდა",
    data: projects[index],
  });
});

// PATCH - პროექტის ნაწილობრივი განახლება ID-ით
app.patch("/projects/:id", (req, res) => {
  const index = projects.findIndex((p) => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "პროექტი ვერ მოიძებნა",
    });
  }

  projects[index] = { ...projects[index], ...req.body };

  res.status(200).json({
    success: true,
    message: "პროექტი წარმატებით განახლდა (ნაწილობრივ)",
    data: projects[index],
  });
});

// DELETE - პროექტის წაშლა ID-ით
app.delete("/projects/:id", (req, res) => {
  const index = projects.findIndex((p) => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "პროექტი ვერ მოიძებნა",
    });
  }

  const deleted = projects.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "პროექტი წარმატებით წაიშალა",
    data: deleted[0],
  });
});

// ================================================
//  SKILLS - CRUD
// ================================================

// GET - ყველა უნარის წაკითხვა
app.get("/skills", (req, res) => {
  res.status(200).json({
    success: true,
    message: "უნარების სია წარმატებით ჩაიტვირთა",
    data: skillsData,
  });
});

// POST - ახალი უნარის დამატება კატეგორიაში
app.post("/skills", (req, res) => {
  const { category, name, level } = req.body;

  if (!category || !name || !level) {
    return res.status(400).json({
      success: false,
      message: "კატეგორია, სახელი და დონე სავალდებულოა",
    });
  }

  if (!skillsData[category]) {
    return res.status(404).json({
      success: false,
      message: `კატეგორია '${category}' ვერ მოიძებნა`,
    });
  }

  const newSkill = { name, level };
  skillsData[category].push(newSkill);

  res.status(201).json({
    success: true,
    message: "უნარი წარმატებით დაემატა",
    data: newSkill,
  });
});

// PUT - უნარის სრული განახლება
app.put("/skills/:category/:name", (req, res) => {
  const { category, name } = req.params;
  const { level } = req.body;

  if (!skillsData[category]) {
    return res.status(404).json({
      success: false,
      message: `კატეგორია '${category}' ვერ მოიძებნა`,
    });
  }

  const index = skillsData[category].findIndex((s) => s.name === name);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `უნარი '${name}' ვერ მოიძებნა`,
    });
  }

  skillsData[category][index] = { name, level };

  res.status(200).json({
    success: true,
    message: "უნარი წარმატებით განახლდა",
    data: skillsData[category][index],
  });
});

// PATCH - უნარის ნაწილობრივი განახლება
app.patch("/skills/:category/:name", (req, res) => {
  const { category, name } = req.params;

  if (!skillsData[category]) {
    return res.status(404).json({
      success: false,
      message: `კატეგორია '${category}' ვერ მოიძებნა`,
    });
  }

  const index = skillsData[category].findIndex((s) => s.name === name);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `უნარი '${name}' ვერ მოიძებნა`,
    });
  }

  skillsData[category][index] = { ...skillsData[category][index], ...req.body };

  res.status(200).json({
    success: true,
    message: "უნარი წარმატებით განახლდა (ნაწილობრივ)",
    data: skillsData[category][index],
  });
});

// DELETE - უნარის წაშლა
app.delete("/skills/:category/:name", (req, res) => {
  const { category, name } = req.params;

  if (!skillsData[category]) {
    return res.status(404).json({
      success: false,
      message: `კატეგორია '${category}' ვერ მოიძებნა`,
    });
  }

  const index = skillsData[category].findIndex((s) => s.name === name);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `უნარი '${name}' ვერ მოიძებნა`,
    });
  }

  const deleted = skillsData[category].splice(index, 1);

  res.status(200).json({
    success: true,
    message: "უნარი წარმატებით წაიშალა",
    data: deleted[0],
  });
});

// ================================
// 404 - Route ვერ მოიძებნა
// ================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `მისამართი '${req.originalUrl}' ვერ მოიძებნა`,
  });
});

// ================================
// სერვერის გაშვება
// ================================
app.listen(PORT, () => {
  console.log(`✅ სერვერი გაეშვა: http://localhost:${PORT}`);
  console.log(`\n📌 მომხმარებლის მარშრუტები:`);
  console.log(`   GET    http://localhost:${PORT}/user`);
  console.log(`   POST   http://localhost:${PORT}/user`);
  console.log(`   PUT    http://localhost:${PORT}/user`);
  console.log(`   PATCH  http://localhost:${PORT}/user`);
  console.log(`   DELETE http://localhost:${PORT}/user`);
  console.log(`\n📌 პროექტების მარშრუტები:`);
  console.log(`   GET    http://localhost:${PORT}/projects`);
  console.log(`   GET    http://localhost:${PORT}/projects/:id`);
  console.log(`   POST   http://localhost:${PORT}/projects`);
  console.log(`   PUT    http://localhost:${PORT}/projects/:id`);
  console.log(`   PATCH  http://localhost:${PORT}/projects/:id`);
  console.log(`   DELETE http://localhost:${PORT}/projects/:id`);
  console.log(`\n📌 უნარების მარშრუტები:`);
  console.log(`   GET    http://localhost:${PORT}/skills`);
  console.log(`   POST   http://localhost:${PORT}/skills`);
  console.log(`   PUT    http://localhost:${PORT}/skills/:კატეგორია/:სახელი`);
  console.log(`   PATCH  http://localhost:${PORT}/skills/:კატეგორია/:სახელი`);
  console.log(`   DELETE http://localhost:${PORT}/skills/:კატეგორია/:სახელი`);
});
