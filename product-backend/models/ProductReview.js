import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

const productReviewSchema = mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Products",
    },
    reviewBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
    reviewFor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
    stars: {
      type: String,
    },
    review: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

productReviewSchema.plugin(mongoosePaginate);

export default mongoose.model("ProductsReview", productReviewSchema);
