import mongoose from "mongoose";

const reviewSchema = mongoose.Schema(
  {
      instructor_name: {
        type: String,
        required: true,
      },
        content: { 
            type: String
        },
        rating: { 
            type: Number
        },
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);
