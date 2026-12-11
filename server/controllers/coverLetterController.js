import CoverLetter from "../models/CoverLetter.js";
import Resume from "../models/Resume.js";

// POST: /api/cover-letters/create
export const createCoverLetter = async (req, res) => {
  try {
    const userId = req.userId;
    const { title, resumeId, jobTitle, companyName } = req.body;

    let senderInfo = {
      full_name: "",
      profession: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      website: "",
    };
    let template = "classic";
    let accent_color = "#1F2937";

    if (resumeId) {
      const resume = await Resume.findOne({ _id: resumeId, userId });
      if (resume) {
        senderInfo = {
          full_name: resume.personal_info?.full_name || "",
          profession: resume.personal_info?.profession || "",
          email: resume.personal_info?.email || "",
          phone: resume.personal_info?.phone || "",
          location: resume.personal_info?.location || "",
          linkedin: resume.personal_info?.linkedin || "",
          website: resume.personal_info?.website || "",
        };
        if (["classic", "modern", "minimal"].includes(resume.template)) {
          template = resume.template;
        }
        accent_color = resume.accent_color || "#1F2937";
      }
    }

    const today = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const coverLetter = await CoverLetter.create({
      userId,
      resumeId: resumeId || null,
      title:
        title?.trim() ||
        (jobTitle && companyName
          ? `${jobTitle} - ${companyName}`
          : "Untitled Cover Letter"),
      template,
      accent_color,
      sender_info: senderInfo,
      recipient_info: {
        hiring_manager: "Hiring Manager",
        company_name: companyName || "",
        company_address: "",
        job_title: jobTitle || "",
        date: today,
      },
      salutation: "Dear Hiring Manager,",
      opening_paragraph: "",
      body_paragraphs: ["", ""],
      closing_paragraph: "",
      sign_off: "Sincerely,",
    });

    return res.status(201).json({
      message: "Cover letter created successfully",
      coverLetter,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// GET: /api/cover-letters/user
export const getUserCoverLetters = async (req, res) => {
  try {
    const userId = req.userId;
    const coverLetters = await CoverLetter.find({ userId }).sort({
      updatedAt: -1,
    });
    return res.status(200).json({ coverLetters });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// GET: /api/cover-letters/get/:id
export const getCoverLetterById = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    const coverLetter = await CoverLetter.findOne({ _id: id, userId });
    if (!coverLetter) {
      return res.status(404).json({ message: "Cover letter not found" });
    }
    return res.status(200).json({ coverLetter });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// GET: /api/cover-letters/public/:id
export const getPublicCoverLetterById = async (req, res) => {
  try {
    const { id } = req.params;
    const coverLetter = await CoverLetter.findOne({ _id: id, public: true });
    if (!coverLetter) {
      return res.status(404).json({ message: "Cover letter not found or is private" });
    }
    return res.status(200).json({ coverLetter });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// PUT: /api/cover-letters/update/:id
export const updateCoverLetter = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    const updates = { ...req.body };
    delete updates._id;
    delete updates.userId;

    const coverLetter = await CoverLetter.findOneAndUpdate(
      { _id: id, userId },
      updates,
      { new: true }
    );

    if (!coverLetter) {
      return res.status(404).json({ message: "Cover letter not found" });
    }

    return res.status(200).json({
      message: "Cover letter saved successfully",
      coverLetter,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// DELETE: /api/cover-letters/delete/:id
export const deleteCoverLetter = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    const deleted = await CoverLetter.findOneAndDelete({ _id: id, userId });
    if (!deleted) {
      return res.status(404).json({ message: "Cover letter not found" });
    }
    return res.status(200).json({ message: "Cover letter deleted successfully" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
