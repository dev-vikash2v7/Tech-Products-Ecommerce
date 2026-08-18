// boostListingRoutes.js
import express from "express";
import {
  createBoostListing,
  getBoostListings,
  getBoostListingById,
  updateBoostListingById,
  deleteBoostListingById,
  getBoostListingsByCategory,
} from "../controllers/boostListing.controller.js";
import { verifyToken } from "../middlewares/Token.js";

const router = express.Router();

// Create a new boost listing
router.post("/", verifyToken, createBoostListing);

// Get all boost listings
router.get("/", getBoostListings);

router.get("/boost-listings-by-category", getBoostListingsByCategory);

// Get a single boost listing by ID
router.get("/:id", getBoostListingById);

// Update a boost listing by ID
router.put("/:id", updateBoostListingById);


// Delete a boost listing by ID
router.delete("/:id", deleteBoostListingById);

export default router;
