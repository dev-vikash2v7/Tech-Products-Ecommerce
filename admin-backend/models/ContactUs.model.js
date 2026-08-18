import { Schema, model } from "mongoose";

const contactUsSchema = new Schema({
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
});

const ContactUs = model(
  "ContactUs",
  contactUsSchema
);

export default ContactUs;
