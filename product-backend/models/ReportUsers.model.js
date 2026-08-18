import mongoose from "mongoose";

const ReportUserSchema = mongoose.Schema(
  {
    userReported: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
    reportReason: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("ReportUser", ReportUserSchema);
