// routes/transaction.routes.js
import express from "express";
import {
  createTransaction,
  getTransactions,
  updateTransactionStatus,
  deleteTransaction,
} from "../controllers/Transaction.controller.js";

import { verifyToken, refreshToken } from "../middlewares/Token.js";

const transactionRouter = express.Router();

transactionRouter.post("/", verifyToken, createTransaction);
transactionRouter.get("/", getTransactions);
transactionRouter.put("/:transactionId", updateTransactionStatus);
transactionRouter.delete("/:transactionId", deleteTransaction);

export default transactionRouter;