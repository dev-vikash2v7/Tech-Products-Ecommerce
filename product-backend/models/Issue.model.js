// models/Transaction.model.js
import mongoose from "mongoose";

const issueSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    productID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Products",
      required: true,
    },
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    date: {
      type: Date, // Store the transaction date
      default: Date.now, // Set the default date to the current date and time
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Issue", issueSchema);
