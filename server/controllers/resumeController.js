import imagekit from "../configs/imageKit.js";
import Resume from "../models/Resume.js";
import fs from 'fs';

// controller for creating a new resume
// POST: /api/resumes/create
export const createResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { title } = req.body;

        // create new resume with clean defaults
        const newResume = await Resume.create({
            userId,
            title: title ? title.trim() : 'Untitled Resume',
            template: 'classic',
            accent_color: '#1F2937',
            public: false,
            professional_summary: '',
            personal_info: {
                image: '',
                full_name: '',
                profession: '',
                email: '',
                phone: '',
                location: '',
                linkedin: '',
                website: ''
            },
            skills: [],
            achievements: [],
            certificates: [],
            languages: [],
            hobbies: [],
            experience: [],
            project: [],
            education: []
        });

        return res.status(201).json({ message: 'Resume created successfully', resume: newResume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// controller for deleting a resume
// DELETE: /api/resumes/delete/:resumeId
export const deleteResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params;

        const deleted = await Resume.findOneAndDelete({ userId, _id: resumeId });
        if (!deleted) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        return res.status(200).json({ message: 'Resume deleted successfully' });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// get user resume by id
// GET: /api/resumes/get/:resumeId
export const getResumeById = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params;

        const resume = await Resume.findOne({ userId, _id: resumeId });

        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }

        resume.__v = undefined;

        return res.status(200).json({ resume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// get resume by id public
// GET: /api/resumes/public/:resumeId
export const getPublicResumeById = async (req, res) => {
    try {
        const { resumeId } = req.params;
        const resume = await Resume.findOne({ public: true, _id: resumeId });

        if (!resume) {
            return res.status(404).json({ message: "Resume not found or is private" });
        }

        return res.status(200).json({ resume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// controller for updating a resume title or metadata
// PUT: /api/resumes/update/:resumeId
export const updateResumeTitle = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params;
        const { title, public: isPublic, template, accent_color } = req.body;

        const updateData = {};
        if (title !== undefined) updateData.title = title.trim();
        if (isPublic !== undefined) updateData.public = Boolean(isPublic);
        if (template !== undefined) updateData.template = template;
        if (accent_color !== undefined) updateData.accent_color = accent_color;

        const resume = await Resume.findOneAndUpdate(
            { userId, _id: resumeId },
            updateData,
            { new: true }
        );

        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        return res.status(200).json({ message: 'Resume updated successfully', resume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// controller for full resume update with optional image
// PUT: /api/resumes/update
export const updateResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId, resumeData, removeBackground } = req.body;
        const image = req.file;

        let resumeDataCopy;
        if (typeof resumeData === 'string') {
            resumeDataCopy = JSON.parse(resumeData);
        } else {
            resumeDataCopy = structuredClone(resumeData);
        }

        if (image) {
            try {
                const imageBufferData = fs.createReadStream(image.path);

                const response = await imagekit.files.upload({
                    file: imageBufferData,
                    fileName: `resume_${Date.now()}.png`,
                    folder: 'user-resumes',
                    transformation: {
                        pre: 'w-300,h-300,fo-face,z-0.75' + (removeBackground ? ',e-bgremove' : '')
                    }
                });

                if (!resumeDataCopy.personal_info) {
                    resumeDataCopy.personal_info = {};
                }
                resumeDataCopy.personal_info.image = response.url;
            } finally {
                // Safely cleanup temporary file
                if (image.path && fs.existsSync(image.path)) {
                    fs.unlink(image.path, () => {});
                }
            }
        }

        // findOneAndUpdate with userId and _id
        const resume = await Resume.findOneAndUpdate(
            { userId, _id: resumeId },
            resumeDataCopy,
            { new: true }
        );

        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }

        return res.status(200).json({ message: 'Saved successfully', resume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};
