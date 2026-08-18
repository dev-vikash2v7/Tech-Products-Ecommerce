import express from "express";
import {
  addCategory,
  getAllCategories,
  getSubcategories,
} from "../controllers/Category.controller.js";

const categoryRouter = express.Router();

// Route to add a new category
categoryRouter.post("/", addCategory);

// Route to get all categories
categoryRouter.get("/", getAllCategories);

// Route to get subcategories from a specific category
categoryRouter.get("/:categoryId/subcategories", getSubcategories);

export default categoryRouter;
