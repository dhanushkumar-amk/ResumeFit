import mongoose from "mongoose";

const CoverLetterSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    resumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Resume", default: null },
    title: { type: String, default: "Untitled Cover Letter" },
    public: { type: Boolean, default: false },
    template: { type: String, default: "classic" },
    accent_color: { type: String, default: "#1F2937" },
    tone: { type: String, default: "professional" },
    sender_info: {
      full_name: { type: String, default: "" },
      profession: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      location: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      website: { type: String, default: "" },
    },
    recipient_info: {
      hiring_manager: { type: String, default: "Hiring Manager" },
      company_name: { type: String, default: "" },
      company_address: { type: String, default: "" },
      job_title: { type: String, default: "" },
      date: { type: String, default: "" },
    },
    job_description: { type: String, default: "" },
    salutation: { type: String, default: "Dear Hiring Manager," },
    opening_paragraph: { type: String, default: "" },
    body_paragraphs: { type: [String], default: ["", ""] },
    closing_paragraph: { type: String, default: "" },
    sign_off: { type: String, default: "Sincerely," },
  },
  { timestamps: true, minimize: false }
);

const CoverLetter = mongoose.model("CoverLetter", CoverLetterSchema);

export default CoverLetter;
