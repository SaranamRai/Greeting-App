const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API endpoint
app.get("/api/greet", (req, res) => {
  res.json({
    message: "Hello Welcome to Live Greeting App!"
  });
});

// Test route
app.get("/", (req, res) => {
  res.send("Server running successfully");
});

// Start server
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
