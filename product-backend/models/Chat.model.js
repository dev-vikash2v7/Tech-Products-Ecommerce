import mongoose from "mongoose";

const ChatSchema = mongoose.Schema(
  {
    chatName: { type: String, trim: true },
    isGroupChat: { type: Boolean, default: false },
    users: [{ type: mongoose.Schema.Types.ObjectId, ref: "Users" }],
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Products" },
    offer: { type: String },
    offerAccepted: { type: Boolean },
    offerRejected: { type: Boolean },
    latestMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
    },
    groupAdmin: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
    isRead: {
      type: Boolean,
      default: false,
    },
    isReadSentTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
    hasMatched: {
      type: Boolean,
    },
    hasBought: {
      type: Boolean,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Chat", ChatSchema);
