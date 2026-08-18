import express from "express";
import {
  createClass,
  getClasses,
  getClassById,
  updateClass,
  deleteClass,
  getMyClasses,
  getClassesCreatedByMe,
} from "../controllers/Class.controller.js";
import { verifyToken, refreshToken } from "../middlewares/Token.js";

const router = express.Router();

// Create a new class
router.post("/", createClass);

// Get all classes
router.get("/", getClasses);

// get my classes instrctor
router.get("/my", verifyToken, getMyClasses);

router.get("/created-by-me", verifyToken, getClassesCreatedByMe);

// Get class by ID
router.get("/:id", getClassById);

// Update a class by ID
router.post("/update/:id", updateClass);

// Delete a class by ID
router.get("/delete/:id", verifyToken, deleteClass);

export default router;
