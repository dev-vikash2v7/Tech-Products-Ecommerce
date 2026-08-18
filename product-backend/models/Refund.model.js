import { Schema, model } from "mongoose";

const refundSchema = new Schema({
  transactionId: {
    type: Schema.Types.ObjectId,
    ref: "Transactions",
    required: true,
  },
  refundAmount: {
    type: Number,
    required: true,
    min: 0,
  },
  reason: {
    type: String,
    required: true,
    trim: true,
  },
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },
  requestedBy: {
    type: Schema.Types.ObjectId,
    ref: "Users", // Assuming you have a User model
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
  },
});

export default model("Refund", refundSchema);