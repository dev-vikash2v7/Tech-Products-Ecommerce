import express from "express";
import { verifyToken } from "../middlewares/Token.js";
import {
  createReview,
  getAllReviews,
  getReviewById,
  updateReview,
  deleteReview,
  getMyReviews,
  getUserReviews,
} from "../controllers/ProductReview.js"; // Update the path accordingly

const router = express.Router();

// Create a new review
router.post("/", verifyToken, createReview);

// Get all reviews
router.get("/reviews", verifyToken, getAllReviews);

router.get("/my-reviews", verifyToken, getMyReviews);


router.get("/user-reviews/:id",verifyToken, getUserReviews);

// Get a specific review by ID
router.get("/reviews/:id", verifyToken, getReviewById);

// Update a review by ID
router.put("/reviews/:id", verifyToken, updateReview);

// Delete a review by ID
router.delete("/reviews/:id", verifyToken, deleteReview);

export default router;
