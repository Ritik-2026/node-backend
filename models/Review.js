import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    code: String,
    language: String,
    optimizedCode: String,
    issues: Array,
    complexity: String,
    accuracy: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);