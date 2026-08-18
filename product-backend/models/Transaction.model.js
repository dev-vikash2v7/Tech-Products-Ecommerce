// models/Transaction.model.js
import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Products",
      required: true,
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: "GBP",
    },
    status: {
      type: String,
      enum: ["pending", "completed", "cancelled"],
      default: "pending",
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

export default mongoose.model("Transactions", transactionSchema);
