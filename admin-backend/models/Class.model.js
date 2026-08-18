import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users", // Reference to the User model
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users", // Reference to the User model
      required: true,
    },
    isEvent: {
      type: Boolean,
    },
    seats: {
      type: Number,
    },
    pricePerPerson: {
      type: Number,
    },
    location: {
      type: String,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
    subcategory: {
      type: String,
    },
    currency: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

classSchema.plugin(mongoosePaginate);

const Class = mongoose.model("Classes", classSchema);

export default Class;
