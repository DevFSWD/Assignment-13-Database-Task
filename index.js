const express = require("express");
const connectDB = require("./config/db");
const postRoutes = require("./routes/postroutes");
const app = express();

let port = 5000;

app.use(express.json());

connectDB();

app.use("/api/posts", postRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the Posts API 🚀");
});

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});