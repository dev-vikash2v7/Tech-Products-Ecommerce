import { Schema, model } from "mongoose";

const contactUsSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
});

const ContactUs = model(
  "ContactUs",
  contactUsSchema
);

export default ContactUs;
