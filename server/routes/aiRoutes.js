import express from "express";
import protect from "../middlewares/authMiddleware.js";
import { enhanceJobDescription, enhanceProfessionalSummary, suggestSkills, uploadResume, generateResume } from "../controllers/aiController.js";

const aiRouter = express.Router();

aiRouter.post('/enhance-pro-sum', protect, enhanceProfessionalSummary)
aiRouter.post('/enhance-job-desc', protect, enhanceJobDescription)
aiRouter.post('/suggest-skills', protect, suggestSkills)
aiRouter.post('/upload-resume', protect, uploadResume)
aiRouter.post('/generate-resume', protect, generateResume)

export default aiRouter