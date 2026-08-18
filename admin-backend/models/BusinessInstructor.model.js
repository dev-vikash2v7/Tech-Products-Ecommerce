import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

const business_instructor_schema = mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      require: true,
    },
    phone: {
      type: String,
      default: "",
    },

    profileImageUrl: {
      type: String,
      default: "",
    },
    mainCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },

    subCategory: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      default: "",
    },

    skills: [
      {
        type: String,
        default: "",
      },
    ],
    serviceName: {
      type: String,
      default: "",
    },
    belongsTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users", // Reference to the User model
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Apply the pagination plugin to your schema
business_instructor_schema.plugin(mongoosePaginate);

export default mongoose.model(
  "BusinessInstructors",
  business_instructor_schema
);
