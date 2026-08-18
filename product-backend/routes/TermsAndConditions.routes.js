// routes/termsAndConditions.js
import express from "express";

const tncRouter = express.Router();

import {
  getTermsAndConditions,
  updateTermsAndConditions,
} from "../controllers/TermsAndConditions.controller.js";

// GET the current Terms and Conditions URL
tncRouter.get("/", getTermsAndConditions);

// PUT to update the Terms and Conditions URL
tncRouter.put("/", updateTermsAndConditions);

export default tncRouter;
