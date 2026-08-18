// subAdmin.model.js

import mongoose from 'mongoose';

const subAdminSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    permissions: {
      userManagement: { type: Boolean, default: false },
      productManagement: { type: Boolean, default: false },
      transactionManagement: { type: Boolean, default: false },
      refundManagement: { type: Boolean, default: false },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('SubAdmin', subAdminSchema);
