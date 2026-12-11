import express from "express";
import { sendContactEmail } from "../configs/emailService.js";

const contactRouter = express.Router();

contactRouter.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await sendContactEmail({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });

    return res.status(200).json({
      message: "Your message has been sent. Our team will respond within 24 hours.",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return res.status(500).json({
      message: error.message || "Failed to send message",
    });
  }
});

export default contactRouter;
