import express from "express";
import bodyParser from "body-parser";


const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));



// Render the home page "/" index.ejs
app.get("/", (req, res) => {
  res.render("index.ejs")
})

app.get("/about", (req, res) => {
  res.render("about.ejs")
})

// projects.js
app.get("/projects", (req, res) => {
  const projects = [
    {
      title: "Real Estate Finder",
      description: "Full stack property browsing platform...",
      tech: ["Node.js", "Express", "PostgreSQL"],
      pic: "/images/CribbUpPix.PNG",
      github: "https://github.com/corjim/CribbUpVol2",
      live: "#"
    },
    {
      title: "User Management System",
      description: "Backend-driven application implementing authentication, CRUD operations, and PostgreSQL integration using MVC architecture.",
      tech: ["Node.js", "Express", "React", "PostgreSQL"],
      pic: "#",
      github: "#",
      live: "#"
    },
    {
      title: "Platify (Flask App)",
      description: "A music playlist management application built with Flask,implementing modular routing and relational database design.",
      tech: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "Bootstrap"],
      pic: "#",
      github: "https://github.com/corjim/Capstone-One_Playlist-project",
      live: "#"
    },
  ];

  res.render("projects.ejs", { projects });
});


app.get("/contact", (req, res) => {
  res.render("contact.ejs")
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
