const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/api/greet", (req, res) => {
  res.json({
    message: "Hello from Node.js server. Welcome to Live Greeting App!"
  });
});

app.get("/", (req, res) => {
  res.send("Server running successfully");
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
