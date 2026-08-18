// models/termsAndConditions.js
import { Schema, model } from "mongoose";

const termsAndConditionsSchema = new Schema({
  url: {
    type: String,
  },
});

const TermsAndConditions = model(
  "TermsAndConditions",
  termsAndConditionsSchema
);

export default TermsAndConditions;
