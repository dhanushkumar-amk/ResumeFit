import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  createCoverLetter,
  deleteCoverLetter,
  getCoverLetterById,
  getPublicCoverLetterById,
  getUserCoverLetters,
  updateCoverLetter,
} from "../controllers/coverLetterController.js";

const coverLetterRouter = express.Router();

coverLetterRouter.post("/create", protect, createCoverLetter);
coverLetterRouter.get("/user", protect, getUserCoverLetters);
coverLetterRouter.get("/get/:id", protect, getCoverLetterById);
coverLetterRouter.get("/public/:id", getPublicCoverLetterById);
coverLetterRouter.put("/update/:id", protect, updateCoverLetter);
coverLetterRouter.delete("/delete/:id", protect, deleteCoverLetter);

export default coverLetterRouter;
