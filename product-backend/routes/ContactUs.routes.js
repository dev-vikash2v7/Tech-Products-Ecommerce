// routes/termsAndConditions.js
import express from "express";

const contactUsRouter = express.Router();

import {
  getContactUs,
  updateContactUs,
} from "../controllers/ContactUs.controller.js";

// GET the current Terms and Conditions URL
contactUsRouter.get("/", getContactUs);

// PUT to update the Terms and Conditions URL
contactUsRouter.put("/", updateContactUs);

export default contactUsRouter;
