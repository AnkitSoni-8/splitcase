import "dotenv/config";
import mongoose from "mongoose";
import { createApp } from "./app.js";
import Expense from "./models/Expense.js";

const PORT = process.env.PORT || 5000;
const { MONGO_URI } = process.env;

if (!MONGO_URI) {
  console.error("MONGO_URI is missing. Copy .env.example to .env and add your MongoDB Atlas connection string.");
  process.exit(1);
}

try {
  await mongoose.connect(MONGO_URI);
  console.log("MongoDB connected");
} catch (err) {
  console.error("MongoDB connection failed:", err.message);
  process.exit(1);
}

createApp(Expense).listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
