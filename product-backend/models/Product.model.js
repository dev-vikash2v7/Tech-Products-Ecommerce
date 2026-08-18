import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

const productSchema = mongoose.Schema(
  {
    title: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      default: "",
    },
    condition: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    transactionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transactions",
    },
    boosted: {
      type: Boolean,
      default: false,
    },
    images: {
      type: Array,
      default: [],
    },
    price: {
      type: Number,
      default: 0,
      require: true,
    },
    currency: {
      type: String,
      default: "GBP",
    },
    currencySymbol: {
      type: String,
      default: "£",
    },
    productBought: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
  
  },
  {
    timestamps: true,
  }
);

productSchema.plugin(mongoosePaginate);

export default mongoose.model("Products", productSchema);
