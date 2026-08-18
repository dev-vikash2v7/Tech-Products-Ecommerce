import express from "express";
import {
  createConnectAccount,
  createPaymentIntent,
  sendPayment,
} from "../controllers/Stripe.controller.js";

const router = express.Router();

router.post("/create_connect_account", createConnectAccount);
router.post("/intent", createPaymentIntent);
router.post("/send-payment", sendPayment);

export default router;
