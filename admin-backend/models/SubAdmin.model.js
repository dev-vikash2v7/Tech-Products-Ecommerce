import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

const subAdminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    access: {
      isUser: Boolean,
      isSupport: Boolean,
      isSettings: Boolean,
      isTransactions: Boolean,
      isReport: Boolean,
      isClasses: Boolean,
      isBookings: Boolean,
    },
    phone: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Apply mongoose-paginate to your schema
subAdminSchema.plugin(mongoosePaginate);

const SubAdmin = mongoose.model("SubAdmin", subAdminSchema);

export default SubAdmin;
