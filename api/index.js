/**
 * Main Entry Point for the Backend Server
 * --------------------------------------
 * This file Initializes the Express application, connects to the database (in-memory by default),
 * sets up middleware, handles Cloudinary image uploads, and defines the API routes.
 */
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import { MongoMemoryServer } from "mongodb-memory-server";

// Config
import { authRouter, userRouter, listingRouter } from "./config/routes.js";
import seedDatabase from "./config/seed.js";
import { upload } from "./config/upload.js";

dotenv.config();

// ── Database ───────────────────────────────────────────
let mongoUri = process.env.MONGO;

const connectDB = async () => {
  if (!mongoUri) {
    const mongoServer = await MongoMemoryServer.create();
    mongoUri = mongoServer.getUri();
    console.log("Using in-memory MongoDB (zero-setup mode)");
  }

  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB!");

  if (!process.env.MONGO) await seedDatabase();
};

connectDB();

// ── Express App ────────────────────────────────────────
const __dirname = path.resolve();
const app = express();

app.use(express.json());
app.use(cookieParser());

// ── Image Upload Endpoint ──────────────────────────────
app.post("/api/upload", upload.array("images", 6), (req, res, next) => {
  try {
    if (!req.files) return res.status(400).json("No files uploaded");

    // With Cloudinary storage, the URL is available directly on 'f.path'
    const urls = req.files.map((f) => f.path);
    res.status(200).json(urls);
  } catch (error) {
    next(error);
  }
});

// ── API Routes ─────────────────────────────────────────
app.use("/api/user", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/listing", listingRouter);

// ── Frontend (Production Build) ────────────────────────
app.use(express.static(path.join(__dirname, "/client/dist")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
});

// ── Error Handler ──────────────────────────────────────
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  return res.status(statusCode).json({ success: false, statusCode, message });
});

// ── Start Server / Export for Vercel ───────────────────
if (process.env.NODE_ENV !== 'production') {
  const port = process.env.PORT || 3005;
  app.listen(port, () => console.log(`Server is running on Port ${port}!`));
}

export default app;
