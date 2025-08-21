// server/src/server.js
import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import noteRoutes from "./routes/noteRoutes.js";

// Load environment variables from .env
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

// Base route
app.get("/", (_, res) => res.send("📝 Notes API is running"));

// Notes routes
app.use("/api/notes", noteRoutes);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB Atlas (or fallback to local if not set)
connectDB(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/notes_db").then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
});
