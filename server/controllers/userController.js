import User from "../models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Resume from "../models/Resume.js";
import CoverLetter from "../models/CoverLetter.js";
import { sendPasswordResetEmail, sendWelcomeEmail, sendEmailVerifyOtpEmail } from "../configs/emailService.js";

const generateToken = (userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return token;
};

// controller for user registration
// POST: /api/users/register
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // check if required fields are present
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // check if user already exists
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // create new user
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            credits: 2
        });

        // Send welcome email in background
        sendWelcomeEmail({ to: email, name }).catch(err => console.error('Welcome email error:', err.message));

        // return success message
        const token = generateToken(newUser._id);
        newUser.password = undefined;

        return res.status(201).json({ message: 'User created successfully', token, user: newUser });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// controller for user login
// POST: /api/users/login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // check if password is correct
        if (!user.comparePassword(password)) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // return success message
        const token = generateToken(user._id);
        user.password = undefined;

        return res.status(200).json({ message: 'Login successful', token, user });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// controller for getting user by id
// GET: /api/users/data
export const getUserById = async (req, res) => {
    try {
        const userId = req.userId;

        // check if user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // return user
        user.password = undefined;
        return res.status(200).json({ user });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// controller for getting user resumes
// GET: /api/users/resumes
export const getUserResumes = async (req, res) => {
    try {
        const userId = req.userId;

        // return user resumes
        const resumes = await Resume.find({ userId }).sort({ updatedAt: -1 });
        return res.status(200).json({ resumes });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// controller for forgot password - generates and emails 6-digit OTP
// POST: /api/users/forgot-password
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: 'Please provide an email address' });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(404).json({ message: 'No account found with this email address' });
        }

        // Generate 6-digit numeric OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        user.resetOtp = otp;
        user.resetOtpExpires = expiresAt;
        await user.save();

        let emailSent = true;
        let warning = null;

        try {
            await sendPasswordResetEmail({
                to: user.email,
                name: user.name,
                otp,
            });
        } catch (mailErr) {
            console.error('Mail send error:', mailErr.message);
            emailSent = false;
            warning = mailErr.message;
        }

        return res.status(200).json({
            success: true,
            message: emailSent
                ? 'A 6-digit OTP has been sent to your email.'
                : 'OTP generated. (Resend test-domain notice: ' + (warning || 'check console') + ')',
            email: user.email,
            // Include OTP in dev response if Resend restricts unverified recipient domain
            devOtp: !emailSent ? otp : undefined,
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// controller to verify OTP
// POST: /api/users/verify-otp
export const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) {
            return res.status(400).json({ message: 'Email and OTP are required' });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (!user.resetOtp || user.resetOtp !== otp.trim()) {
            return res.status(400).json({ message: 'Invalid OTP code. Please check and try again.' });
        }

        if (!user.resetOtpExpires || user.resetOtpExpires < new Date()) {
            return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
        }

        return res.status(200).json({
            success: true,
            message: 'OTP verified successfully.',
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// controller to reset password using verified OTP
// POST: /api/users/reset-password
export const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        if (!email || !otp || !newPassword) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters long' });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (!user.resetOtp || user.resetOtp !== otp.trim()) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        if (!user.resetOtpExpires || user.resetOtpExpires < new Date()) {
            return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
        }

        // Hash new password and clear OTP
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetOtp = null;
        user.resetOtpExpires = null;
        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Password reset successfully! You can now log in with your new password.',
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


// controller to update user profile (e.g. name)
// PUT: /api/users/profile
export const updateProfile = async (req, res) => {
    try {
        const userId = req.userId;
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({ message: 'Name is required' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.name = name.trim();
        await user.save();
        user.password = undefined;

        return res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// controller to change password
// PUT: /api/users/change-password
export const changePassword = async (req, res) => {
    try {
        const userId = req.userId;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: 'Current password and new password are required' });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ message: 'New password must be at least 6 characters' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (!user.comparePassword(currentPassword)) {
            return res.status(400).json({ message: 'Current password is incorrect' });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Password changed successfully',
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// controller to delete account & all data ("Delete My Data" - DPDP Act)
// DELETE: /api/users/account
export const deleteAccount = async (req, res) => {
    try {
        const userId = req.userId;
        await Resume.deleteMany({ userId });
        await CoverLetter.deleteMany({ userId });
        await User.findByIdAndDelete(userId);

        return res.status(200).json({
            success: true,
            message: 'Your account and all associated resumes have been permanently deleted',
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// POST: /api/users/send-verify-otp
export const sendEmailVerificationOtp = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (user.isEmailVerified) {
            return res.status(400).json({ message: 'Email is already verified' });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.emailVerifyOtp = otp;
        user.emailVerifyOtpExpires = new Date(Date.now() + 15 * 60 * 1000);
        await user.save();

        await sendEmailVerifyOtpEmail({ to: user.email, name: user.name, otp });

        return res.status(200).json({ message: 'Verification OTP sent to your email' });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Failed to send verification code' });
    }
};

// POST: /api/users/verify-email
export const verifyEmailOtp = async (req, res) => {
    try {
        const userId = req.userId;
        const { otp } = req.body;
        if (!otp || !String(otp).trim()) {
            return res.status(400).json({ message: 'OTP is required' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (!user.emailVerifyOtp || user.emailVerifyOtp !== String(otp).trim()) {
            return res.status(400).json({ message: 'Invalid verification OTP' });
        }

        if (!user.emailVerifyOtpExpires || user.emailVerifyOtpExpires < new Date()) {
            return res.status(400).json({ message: 'Verification OTP has expired' });
        }

        user.isEmailVerified = true;
        user.emailVerifyOtp = null;
        user.emailVerifyOtpExpires = null;
        await user.save();

        user.password = undefined;
        return res.status(200).json({ message: 'Email verified successfully', user });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Failed to verify email' });
    }
};
