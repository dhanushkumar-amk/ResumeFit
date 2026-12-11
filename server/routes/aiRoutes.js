import express from "express";
import protect from "../middlewares/authMiddleware.js";
import { enhanceJobDescription, enhanceProfessionalSummary, suggestSkills, uploadResume, generateResume, calculateAtsScore, generateCoverLetter, enhanceCoverLetter, tailorExistingResume } from "../controllers/aiController.js";

const aiRouter = express.Router();

aiRouter.post('/enhance-pro-sum', protect, enhanceProfessionalSummary)
aiRouter.post('/enhance-job-desc', protect, enhanceJobDescription)
aiRouter.post('/suggest-skills', protect, suggestSkills)
aiRouter.post('/upload-resume', protect, uploadResume)
aiRouter.post('/generate-resume', protect, generateResume)
aiRouter.post('/ats-score', protect, calculateAtsScore)
aiRouter.post('/generate-cover-letter', protect, generateCoverLetter)
aiRouter.post('/enhance-cover-letter', protect, enhanceCoverLetter)
aiRouter.post('/tailor-resume', protect, tailorExistingResume)

export default aiRouter