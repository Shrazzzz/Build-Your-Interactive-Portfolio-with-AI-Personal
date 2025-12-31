const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/projects", (req, res) => {
  res.json([
    {
      title: "Interactive AI Portfolio",
      description: "Personal portfolio with frontend, backend, and AI features",
      tech: "Next.js, Tailwind CSS, Node.js"
    },
    {
      title: "Crowd Monitoring System",
      description: "Crowd detection using computer vision",
      tech: "Python, OpenCV"
    }
  ]);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
