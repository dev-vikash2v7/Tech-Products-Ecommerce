import mongoose from "mongoose";

const { Schema } = mongoose;

const faqSchema = new Schema({
  question: {
    type: String,
  },
  answer: {
    type: String,
  },
  priority: {
    type: Number,
  },
});

const FAQ = mongoose.model("FAQ", faqSchema);

export default FAQ;
