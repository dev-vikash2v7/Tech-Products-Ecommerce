import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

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
      require: true,
      unique: true,
    },
    phone: {
      type: String,
      default: "",
    },
    phoneVerified: {
      type: Boolean,
      default: false,
    },
    password: {
      type: String,
    },
    role: {
      type: String,
      default: "",
    },
    primaryLocation: {
      type: String,
      default: "",
    },
    storeLocation: {
      lat: {
        type: Number,
        default: 0, // default latitude value
      },
      long: {
        type: Number,
        default: 0, // default longitude value
      },
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
    profileImageUrl: {
      type: String,
      default: "",
    },
    mainCategory: {
      type: String,
      default: "",
    },
    subCategory: {
      type: String,
      default: "",
    },
    website: {
      type: String,
      default: "",
    },
    instagramHandle: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    phoneIsWhatsapp: {
      type: Boolean,
      default: false,
    },
    bookings: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Bookings",
      },
    ],
    classes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Classes",
      },
    ],
    availableRoles: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Apply the pagination plugin to your schema
user_schema.plugin(mongoosePaginate);

export default mongoose.model("Users", user_schema);
