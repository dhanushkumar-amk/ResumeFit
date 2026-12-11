import Application from "../models/Application.js";

// GET: /api/applications/user
export const getUserApplications = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.userId })
      .populate("resumeId", "title template")
      .populate("coverLetterId", "title template")
      .sort({ updatedAt: -1 });
    return res.status(200).json({ applications });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// POST: /api/applications/create
export const createApplication = async (req, res) => {
  try {
    const { company, role, status, jobUrl, resumeId, coverLetterId, appliedDate, notes } = req.body;
    if (!company?.trim() || !role?.trim()) {
      return res.status(400).json({ message: "Company and role are required" });
    }

    const application = await Application.create({
      userId: req.userId,
      company: company.trim(),
      role: role.trim(),
      status: status || "saved",
      jobUrl: jobUrl?.trim() || "",
      resumeId: resumeId || null,
      coverLetterId: coverLetterId || null,
      appliedDate: appliedDate || new Date().toISOString().slice(0, 10),
      notes: notes?.trim() || "",
    });

    const populated = await Application.findById(application._id)
      .populate("resumeId", "title template")
      .populate("coverLetterId", "title template");

    return res.status(201).json({
      message: "Application added",
      application: populated,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// PUT: /api/applications/update/:id
export const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };
    delete updates._id;
    delete updates.userId;
    if (updates.resumeId === "") updates.resumeId = null;
    if (updates.coverLetterId === "") updates.coverLetterId = null;

    const application = await Application.findOneAndUpdate(
      { _id: id, userId: req.userId },
      updates,
      { new: true }
    )
      .populate("resumeId", "title template")
      .populate("coverLetterId", "title template");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    return res.status(200).json({
      message: "Application updated",
      application,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// DELETE: /api/applications/delete/:id
export const deleteApplication = async (req, res) => {
  try {
    const deleted = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!deleted) {
      return res.status(404).json({ message: "Application not found" });
    }
    return res.status(200).json({ message: "Application deleted" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
