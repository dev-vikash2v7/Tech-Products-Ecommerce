import { Router } from "express";
const refundRouter = Router();
import {
  createRefund,
  getAllRefunds,
  getRefundById,
  updateRefundStatus,
  deleteRefund,
} from "../controllers/Refund.controller.js";

import { verifyToken, refreshToken } from "../middlewares/Token.js";

// Create a new refund
refundRouter.post("/", verifyToken, createRefund);

// Get all refunds
refundRouter.get("/", getAllRefunds);

// Get a single refund by ID
refundRouter.get("/:id", getRefundById);

// Update a refund's status
refundRouter.put("/:id", updateRefundStatus);

// Delete a refund
refundRouter.delete("/:id", deleteRefund);

export default refundRouter;
