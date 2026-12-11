import express from "express";
import {
    getUserById,
    getUserResumes,
    loginUser,
    registerUser,
    forgotPassword,
    verifyOtp,
    resetPassword,
    updateProfile,
    changePassword,
    deleteAccount,
    sendEmailVerificationOtp,
    verifyEmailOtp,
} from "../controllers/userController.js";
import protect from "../middlewares/authMiddleware.js";

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/forgot-password', forgotPassword);
userRouter.post('/verify-otp', verifyOtp);
userRouter.post('/reset-password', resetPassword);

userRouter.get('/data', protect, getUserById);
userRouter.get('/resumes', protect, getUserResumes);

userRouter.put('/profile', protect, updateProfile);
userRouter.put('/change-password', protect, changePassword);
userRouter.delete('/account', protect, deleteAccount);
userRouter.post('/send-verify-otp', protect, sendEmailVerificationOtp);
userRouter.post('/verify-email', protect, verifyEmailOtp);

export default userRouter;
