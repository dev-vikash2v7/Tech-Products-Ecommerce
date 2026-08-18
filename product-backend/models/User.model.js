import mongoose from "mongoose";


const noteSchema = new mongoose.Schema({
  title: String,
  date: { type: Date, default: Date.now },
});

const user_schema = mongoose.Schema(
  {
    firstName: {
      type: String,
      default: "",
    },
    lastName: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      require: true,
      unique: true,
    },
    settings: {
      type: Array,
      default: [],
    },
    isVerified: { type: Boolean },
    profileImageUrl: {
      type: String,
      default: "",
    },
    isSeller: {
      type: Boolean,
      default: true,
    },
    documentsStatus: {
      type: String,
      default: "",
    },
    accountId: {
      type: String,
    },

    content: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Products",
      },
    ],
    userID: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
      },
    ],
    productID: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Products",
      },
    ],

    subscriptionID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subscriptions",
      },

    recentlyViewed: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Products",
      },
    ],
    isBlocked: {
      type: Boolean,
      default: false,
    },

    notes : [noteSchema]
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Users", user_schema);
