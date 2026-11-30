const express = require("express");

const app = express();
const PORT = 3000;

// ================================
// მომხმარებლის ინფორმაცია
// ================================
const user = {
  id: 1,
  name: "ლუკა მამულაშვილი",
  email: "luka@example.com",
  age: 25,
  role: "ფულ-სტეკ დეველოპერი",
  skills: ["JavaScript", "Node.js", "Express.js", "React"],
};

// ================================
// პროექტების მასივი
// ================================
const projects = [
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

// ================================
// Route 1: GET /user
// დააბრუნებს მომხმარებლის ინფორმაციას
// ================================
app.get("/user", (req, res) => {
  res.status(200).json({
    success: true,
    message: "მომხმარებლის ინფორმაცია წარმატებით მოიძებნა",
    data: user,
  });
});

// ================================
// Route 2: GET /projects
// დააბრუნებს პროექტების მასივს
// ================================
app.get("/projects", (req, res) => {
  res.status(200).json({
    success: true,
    message: "პროექტები წარმატებით ჩაიტვირთა",
    count: projects.length,
    data: projects,
  });
});

// ================================
// Route 3: GET /skills
// დააბრუნებს პროგრამირების ენების სიას კატეგორიებით
// ================================
const skillsData = {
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

app.get("/skills", (req, res) => {
  res.status(200).json({
    success: true,
    message: "უნარების სია წარმატებით ჩაიტვირთა",
    data: skillsData,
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
  console.log(`📌 ხელმისაწვდომი მარშრუტები:`);
  console.log(`   GET http://localhost:${PORT}/user`);
  console.log(`   GET http://localhost:${PORT}/projects`);
  console.log(`   GET http://localhost:${PORT}/skills`);
});
