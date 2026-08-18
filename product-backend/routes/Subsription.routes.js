// routes/termsAndConditions.js
import express from "express";

const subscriptionRouter = express.Router();

import {
  getSubscription,
  insertSubscription,
  updateSubscription
} from "../controllers/Subscription.controller.js";

subscriptionRouter.get("/", getSubscription);
subscriptionRouter.post("/insert", insertSubscription);
subscriptionRouter.put("/update", updateSubscription);

export default subscriptionRouter;
