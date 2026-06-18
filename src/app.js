import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.status(200).send("Hello, World!");
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

export default app;
