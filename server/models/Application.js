import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["saved", "applied", "interview", "offer", "rejected"],
      default: "saved",
    },
    jobUrl: { type: String, default: "" },
    resumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Resume", default: null },
    coverLetterId: { type: mongoose.Schema.Types.ObjectId, ref: "CoverLetter", default: null },
    appliedDate: { type: String, default: "" },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", ApplicationSchema);

export default Application;
