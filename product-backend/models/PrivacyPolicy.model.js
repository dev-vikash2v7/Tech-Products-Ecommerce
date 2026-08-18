import { Schema, model } from "mongoose";

const privacyPolicySchema = new Schema({
  url: {
    type: String,
    required: true,
  },
});

const PrivacyPolicy = model(
  "PrivacyPolicy",
  privacyPolicySchema
);

export default PrivacyPolicy;
