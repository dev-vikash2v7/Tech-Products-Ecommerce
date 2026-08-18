// Condition.model.js
import mongoose from "mongoose";

const conditionSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Condition", conditionSchema);
