import express from "express";

const app = express();
const PROJECT_NAME = process.env.PROJECT_NAME || "Kubernates";
app.get("/", (req, res) => {
  res.send(`Hello, World! ${PROJECT_NAME} is running.`);
});
app.get("/health", (req, res) => {
  res.send(`Hello, World! ${PROJECT_NAME} is healthy.`);
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
