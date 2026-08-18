// subAdmin.model.js

import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema(
  {
    name : {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    commission: {
      type: Number,
      required: true,
    },
  },
);

export default mongoose.model('Subscriptions', SubscriptionSchema);
