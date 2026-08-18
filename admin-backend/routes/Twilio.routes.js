import express from "express";
import { GetCode, VerifyCode } from "../controllers/Twilio.controller.js";

const twilioRoutes = express.Router();

twilioRoutes.get("/", (req, res) => {
  res.send(`🚀 Hello Twillio 🚀 `);
});
twilioRoutes.post("/code", GetCode);

twilioRoutes.post("/verify", VerifyCode);

export default twilioRoutes;