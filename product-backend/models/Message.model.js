import mongoose from "mongoose";

const messageSchema = mongoose.Schema(
  {
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
    content: { type: String, trim: true, default: "" },
    mediaUrl: { type: String, trim: true },
    chat: { type: mongoose.Schema.Types.ObjectId, ref: "Chat" },
    price: { type: String },
    offerAccepted: { type: Boolean },
    offerRejected: { type: Boolean },
    deliveryDetails: {
      type: Object,
    },
    orderSent: { type: Boolean },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "Users" }],
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);
