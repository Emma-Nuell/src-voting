import express from "express";
import {
  getAllCategories,
  getCategoryBySlug,
  castVote,
  getResults,
} from "../controllers/voteController.js";

const router = express.Router();

// GET all categories
// router.get("/categories", getAllCategories);

// GET live results (nominees sorted by votes)
// router.get("/results", getResults);

// GET single category by slug
// router.get("/categories/:slug", getCategoryBySlug);

// POST cast a vote
// router.post("/vote", castVote);

export default router;
