// routes/termsAndConditions.js
import express from "express";

const privacyPolicyRouter = express.Router();

import {
  getPrivacyPolicy,
  updatePrivacyPolicy,
} from "../controllers/PrivacyPolicy.controller.js";

// GET the current Terms and Conditions URL
privacyPolicyRouter.get("/", getPrivacyPolicy);

// PUT to update the Terms and Conditions URL
privacyPolicyRouter.put("/", updatePrivacyPolicy);

export default privacyPolicyRouter;
