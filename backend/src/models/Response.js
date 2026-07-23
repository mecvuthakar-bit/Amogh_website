import mongoose from "mongoose";

const responseSchema = new mongoose.Schema(
  {
    answer: {
      type: String,
      required: [true, "Please select a response"],
      enum: [
        "I need some time",
        "Let’s talk",
        "I am ready to fix this together",
        "Custom response",
      ],
      trim: true,
    },
    message: {
      type: String,
      trim: true,
      maxlength: [1200, "Message cannot exceed 1200 characters"],
      default: "",
    },
    plan: {
      activity: {
        type: String,
        enum: ["", "Coffee", "Long walk", "Dinner", "Video call", "Just talk"],
        default: "",
      },
      preferredDate: { type: String, trim: true, default: "" },
      preferredTime: { type: String, trim: true, default: "" },
    },
    visitorNote: {
      type: String,
      trim: true,
      maxlength: [120, "Note cannot exceed 120 characters"],
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Response", responseSchema);
