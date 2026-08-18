// BoostListing.model.js
import mongoose from "mongoose";

const boostListingSchema = mongoose.Schema(
  {
    days: {
      type: Number,
      required: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    discountType: {
      type: String,
    },
    discountAmount: {
      type: Number,
    },
    transactionId: {
      type: Object,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Products",
    },
    boostedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
    endDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("BoostListing", boostListingSchema);
