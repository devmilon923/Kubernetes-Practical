import express from "express";

const app = express();
const HOSTNAME = process.env.HOSTNAME || "Kubernates";
app.get("/", (req, res) => {
  res.send(`Hello, World! ${HOSTNAME} is running.`);
});
app.get("/health", (req, res) => {
  res.send(`Hello, World! ${HOSTNAME} is healthy.`);
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
