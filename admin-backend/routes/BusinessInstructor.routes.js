import express from "express";
import {
  getAllBusinessInstructorsDropDown,
  getBusinessInstructorById,
  createBusinessInstructor,
  updateBusinessInstructor,
  deleteBusinessInstructor,
} from "../controllers/BusinessInstructor.controller.js";

import { verifyToken, refreshToken } from "../middlewares/Token.js";

const BusinessInstructorRouter = express.Router();

BusinessInstructorRouter.get(
  "/businessInstructorsDropDown",
  verifyToken,
  getAllBusinessInstructorsDropDown
);
BusinessInstructorRouter.get(
  "/businessInstructors/:id",
  getBusinessInstructorById
);
BusinessInstructorRouter.post("/businessInstructors", createBusinessInstructor);
BusinessInstructorRouter.put(
  "/businessInstructors/:id",
  updateBusinessInstructor
);
BusinessInstructorRouter.delete(
  "/businessInstructors/:id",
  deleteBusinessInstructor
);

export default BusinessInstructorRouter;
