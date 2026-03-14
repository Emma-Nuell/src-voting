import express from "express";
import {
  adminLogin,
  getDashboard,
  updateVoteCount,
  toggleCategory,
} from "../controllers/adminController.js";
import adminAuth from "../middlewares/adminAuth.js";

const router = express.Router();

// POST admin login (public)
router.post("/login", adminLogin);

// Protected admin routes
router.get("/dashboard", adminAuth, getDashboard);
router.put("/vote", adminAuth, updateVoteCount);
router.patch("/category/:id", adminAuth, toggleCategory);

export default router;
