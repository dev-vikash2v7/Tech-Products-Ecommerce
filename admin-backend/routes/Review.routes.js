import express from "express";
import { verifyToken } from "../middlewares/Token.js";
import {
  createReview, getAllReviews
} from "../controllers/Reviews.controller.js";


const reviewRouter = express.Router();

reviewRouter.post("/create",verifyToken ,  createReview);
reviewRouter.get("/",verifyToken ,  getAllReviews);

export default reviewRouter;
