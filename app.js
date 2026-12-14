import express from "express";
import cors from "cors";
import { createExpenseRouter } from "./routes/expenses.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

export function createApp(Expense) {
  const app = express();

  // CLIENT_ORIGIN can hold one or more comma-separated origins. If it is empty, all origins are allowed.
  const origins = (process.env.CLIENT_ORIGIN || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  app.use(cors(origins.length ? { origin: origins } : undefined));
  app.use(express.json());

  app.get("/api/health", (req, res) => res.json({ status: "ok" }));
  app.use("/api/expenses", createExpenseRouter(Expense));

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
