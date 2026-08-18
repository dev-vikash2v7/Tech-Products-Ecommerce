// categoryRoutes.js
import express from "express";
import {
  createCondition,
  getAllConditions,
  deleteCondition,
  updateCondition,
} from "../controllers/Condition.controller.js";

const conditionRouter = express.Router();

conditionRouter.post("/", createCondition);
conditionRouter.get("/", getAllConditions);
conditionRouter.put("/:conditionId", updateCondition);
conditionRouter.delete("/:conditionId", deleteCondition);

export default conditionRouter;
