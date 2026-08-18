import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

// Define the Transaction schema
const transactionSchema = new mongoose.Schema(
  {
    stripeId: {
      type: String,
    },
    amount: {
      type: Number,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
  },
  {
    timestamps: true,
  }
);

// Apply the pagination plugin to the Transaction schema
transactionSchema.plugin(mongoosePaginate);

const Transaction = mongoose.model("Transactions", transactionSchema);

export default Transaction;
