import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  createApplication,
  deleteApplication,
  getUserApplications,
  updateApplication,
} from "../controllers/applicationController.js";

const applicationRouter = express.Router();

applicationRouter.get("/user", protect, getUserApplications);
applicationRouter.post("/create", protect, createApplication);
applicationRouter.put("/update/:id", protect, updateApplication);
applicationRouter.delete("/delete/:id", protect, deleteApplication);

export default applicationRouter;
