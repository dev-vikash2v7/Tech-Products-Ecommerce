import mongoose from "mongoose";

const verificationSchema = mongoose.Schema(
  {
    sessionId: {
      type: String,
      default: "",
    },
    sessionUrl: {
      type: String,
      default: "",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Verifications", verificationSchema);
