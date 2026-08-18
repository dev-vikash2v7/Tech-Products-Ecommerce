import express from "express";

import {
  createVeriffSession,
  getSessionInfo,
  sendMedia,
} from "../controllers/Verification.controller.js";

import { verifyToken } from "../middlewares/Token.js";

const verificationRouter = express.Router();

// Routes

verificationRouter.get("/", (req, res) => {
  res.send(`🚀 Hello Veriff 🚀 `);
});

verificationRouter.get(
  "/get-session-id/:firstname/:lastname",
  verifyToken,
  createVeriffSession
);
verificationRouter.get("/get-session-info", verifyToken, getSessionInfo);
verificationRouter.post("/send-media", verifyToken, sendMedia);

export default verificationRouter;
