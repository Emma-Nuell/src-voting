import express from "express";
import http from "http";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";

import { apiLimiter } from "./middlewares/rateLimiter.js";
import connectDB from "./config/database.js";
import errorHandler from "./middlewares/errorhandler.js";
import logger from "./middlewares/logger.js";

import voteRoutes from "./routes/voteRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();


export const app = express();

app.set("trust proxy", 1);


const server = http.createServer(app);
const port = process.env.PORT || 4000;

//middleware
app.use(cors());
app.use(helmet());
app.use(apiLimiter);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

//api creation
app.get("/", (req, res) => {
  res.send("Vogue Voting API is running");
});

connectDB();

// Routes
app.use("/api", voteRoutes);
app.use("/api/admin", adminRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use(errorHandler);

server.listen(port, (error) => {
  if (!error) {
    console.log("server is running on port", port);
  } else {
    console.log("Error :", error);
  }
});

process.on("unhandledRejection", (reason, promise) => {
  console.log(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
  server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.log(`Uncaught Exception: ${error.message}`);
  server.close(() => process.exit(1));
});
