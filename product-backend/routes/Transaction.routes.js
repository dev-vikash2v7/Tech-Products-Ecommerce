// routes/transaction.routes.js
import express from "express";
import {
  createTransaction,
  getTransactions,
  updateTransactionStatus,
  deleteTransaction,
  getMyTransactions,
  getUserTransactions,
  getMonthlyTransactions,
  getDailyTransactions
} from "../controllers/Transaction.controller.js";

import { verifyToken, refreshToken } from "../middlewares/Token.js";

const transactionRouter = express.Router();

transactionRouter.post("/", createTransaction);
transactionRouter.get("/", getTransactions);
transactionRouter.get("/my", verifyToken,getMyTransactions);
transactionRouter.get("/user/:userId", getUserTransactions);

transactionRouter.put("/:transactionId", updateTransactionStatus);
transactionRouter.delete("/:transactionId", deleteTransaction);

transactionRouter.get("/getDailyTransactions", getDailyTransactions);
transactionRouter.get("/getMonthlyTransactions", getMonthlyTransactions);


export default transactionRouter;
