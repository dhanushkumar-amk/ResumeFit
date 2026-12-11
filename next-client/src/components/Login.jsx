"use client";

import {
  Lock,
  Mail,
  User2Icon,
  GraduationCap,
  ArrowLeft,
  KeyRound,
  Eye,
  EyeOff,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react';
import React, { Suspense, useState, useEffect, useRef } from 'react';
import api from '../configs/api';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import toast from 'react-hot-toast';
import { useSearchParams } from 'next/navigation';

function LoginForm() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const urlState = searchParams ? searchParams.get('state') : null;

  // States: 'login' | 'register' | 'forgot' | 'otp' | 'reset'
  const [state, setState] = useState(urlState || 'login');

  useEffect(() => {
    if (urlState && ['login', 'register', 'forgot', 'reset'].includes(urlState)) {
      setState(urlState);
    }
  }, [urlState]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  // Password reset flow states
  const [resetEmail, setResetEmail] = useState('');
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const otpInputRefs = useRef([]);

  // Countdown timer for resend OTP
  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 1. Handle Login & Register Submit
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const endpoint = state === 'login' ? '/api/users/login' : '/api/users/register';
      const { data } = await api.post(endpoint, formData);
      dispatch(login(data));
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', data.token);
      }
      toast.success(data.message || (state === 'login' ? 'Welcome back!' : 'Account created successfully!'));
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Handle Forgot Password (Send OTP)
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    const targetEmail = resetEmail.trim() || formData.email.trim();
    if (!targetEmail) {
      toast.error('Please enter your email address');
      return;
    }
    setIsLoading(true);
    try {
      const { data } = await api.post('/api/users/forgot-password', { email: targetEmail });
      setResetEmail(targetEmail);
      setState('otp');
      setResendCooldown(60);
      toast.success(data.message || 'OTP verification code sent to your email.');

      // Focus first OTP input on next tick
      setTimeout(() => {
        if (otpInputRefs.current[0]) {
          otpInputRefs.current[0].focus();
        }
      }, 100);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Handle OTP Box Changes (Auto-focus & Paste)
  const handleOtpChange = (index, value) => {
    // Only allow single digit
    const cleaned = value.replace(/\D/g, '');
    const newOtp = [...otpValues];

    if (cleaned.length > 0) {
      newOtp[index] = cleaned[cleaned.length - 1];
      setOtpValues(newOtp);

      // Focus next input if available
      if (index < 5 && otpInputRefs.current[index + 1]) {
        otpInputRefs.current[index + 1].focus();
      }
    } else {
      newOtp[index] = '';
      setOtpValues(newOtp);
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpInputRefs.current[index - 1].focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      const newOtp = [...otpValues];
      for (let i = 0; i < pasted.length; i++) {
        newOtp[i] = pasted[i];
      }
      setOtpValues(newOtp);
      const nextIndex = Math.min(pasted.length, 5);
      if (otpInputRefs.current[nextIndex]) {
        otpInputRefs.current[nextIndex].focus();
      }
    }
  };

  // 4. Handle Verify OTP Submit
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otp = otpValues.join('');
    if (otp.length !== 6) {
      toast.error('Please enter the complete 6-digit OTP');
      return;
    }
    setIsLoading(true);
    try {
      const { data } = await api.post('/api/users/verify-otp', {
        email: resetEmail,
        otp,
      });
      toast.success(data.message || 'OTP verified successfully!');
      setState('reset');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 5. Handle Resend OTP
  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setIsLoading(true);
    try {
      const { data } = await api.post('/api/users/forgot-password', { email: resetEmail });
      setResendCooldown(60);
      setOtpValues(['', '', '', '', '', '']);
      toast.success(data.message || 'New OTP sent to your email.');
      if (otpInputRefs.current[0]) {
        otpInputRefs.current[0].focus();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 6. Handle Reset Password Submit
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!newPassword) {
      toast.error('Please enter a new password');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await api.post('/api/users/reset-password', {
        email: resetEmail,
        otp: otpValues.join(''),
        newPassword,
      });

      toast.success(data.message || 'Password reset successfully!');
      // Pre-fill email and switch to login
      setFormData((prev) => ({ ...prev, email: resetEmail, password: '' }));
      setState('login');
      // Reset flow variables
      setOtpValues(['', '', '', '', '', '']);
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#FAF9F6] px-4 py-12">
      <div className="w-full max-w-[400px] border border-stone-200/90 rounded-xl p-7 sm:p-9 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.05)] relative">
        {/* Brand Logo Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center gap-2 mb-2">
            <img src="/logo.svg" alt="ResumeFit" className="h-9 w-auto" />
          </div>
          <span className="text-xs text-stone-500">Tailor in 60s · Beat the ATS</span>
        </div>

        {/* ===================== VIEW 1: LOGIN / REGISTER ===================== */}
        {(state === 'login' || state === 'register') && (
          <form onSubmit={handleAuthSubmit} className="text-center">
            <h1 className="font-display text-3xl font-normal text-[#171614] tracking-tight">
              {state === 'login' ? 'Sign in to ResumeFit' : 'Create your account'}
            </h1>
            <p className="text-stone-500 text-xs sm:text-sm mt-1.5">
              {state === 'login'
                ? 'Access your saved resumes, cover letters, and ATS audits'
                : 'Start with two free tailored resumes and ATS keyword checks'}
            </p>

            {state === 'register' && (
              <div className="flex items-center mt-6 w-full bg-[#FAF9F6] border border-stone-200 focus-within:border-[#15803D] focus-within:bg-white h-11 rounded-lg overflow-hidden px-3.5 gap-3 transition-colors">
                <User2Icon size={16} strokeWidth={1.5} className="text-stone-400 shrink-0" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  className="border-none outline-none ring-0 w-full bg-transparent text-sm text-stone-800 placeholder-stone-400"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="flex items-center w-full mt-4 bg-[#FAF9F6] border border-stone-200 focus-within:border-[#15803D] focus-within:bg-white h-11 rounded-lg overflow-hidden px-3.5 gap-3 transition-colors">
              <Mail size={16} strokeWidth={1.5} className="text-stone-400 shrink-0" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="border-none outline-none ring-0 w-full bg-transparent text-sm text-stone-800 placeholder-stone-400"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex items-center mt-3.5 w-full bg-[#FAF9F6] border border-stone-200 focus-within:border-[#15803D] focus-within:bg-white h-11 rounded-lg overflow-hidden px-3.5 gap-3 transition-colors">
              <Lock size={16} strokeWidth={1.5} className="text-stone-400 shrink-0" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                className="border-none outline-none ring-0 w-full bg-transparent text-sm text-stone-800 placeholder-stone-400"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-stone-400 hover:text-stone-600 focus:outline-none p-1"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
              </button>
            </div>

            {state === 'login' && (
              <div className="mt-3 text-right">
                <button
                  onClick={() => {
                    setResetEmail(formData.email);
                    setState('forgot');
                  }}
                  className="text-xs font-medium text-[#15803D] hover:underline"
                  type="button"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 w-full h-11 rounded-lg text-white font-medium text-sm bg-[#15803D] hover:bg-[#166534] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isLoading && <LoaderCircle className="size-4 animate-spin" />}
              <span>{state === 'login' ? 'Sign in' : 'Create account'}</span>
            </button>

            <p
              onClick={() => setState((prev) => (prev === 'login' ? 'register' : 'login'))}
              className="text-stone-500 text-xs sm:text-sm mt-5 cursor-pointer select-none"
            >
              {state === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
              <span className="text-[#15803D] font-medium hover:underline">
                {state === 'login' ? 'Sign up' : 'Log in'}
              </span>
            </p>
          </form>
        )}

        {/* ===================== VIEW 2: FORGOT PASSWORD ===================== */}
        {state === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="text-left">
            <button
              type="button"
              onClick={() => setState('login')}
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 mb-4 transition cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to Login
            </button>

            <div className="flex items-center gap-2.5 mb-2">
              <div className="size-8 rounded-lg bg-[#F2F0EB] border border-stone-200 flex items-center justify-center text-stone-700">
                <KeyRound size={16} strokeWidth={1.5} />
              </div>
              <h2 className="text-stone-900 text-lg font-medium">Reset password</h2>
            </div>

            <p className="text-stone-500 text-xs leading-relaxed mb-6">
              Enter your registered email and we&apos;ll send a 6-digit OTP code to verify your identity.
            </p>

            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              Email address
            </label>
            <div className="flex items-center w-full bg-[#FAF9F6] border border-stone-200 focus-within:border-[#15803D] focus-within:bg-white h-11 rounded-lg overflow-hidden px-3.5 gap-3 transition-colors">
              <Mail size={16} strokeWidth={1.5} className="text-stone-400 shrink-0" />
              <input
                type="email"
                placeholder="name@company.com"
                className="border-none outline-none ring-0 w-full bg-transparent text-sm text-stone-800 placeholder-stone-400"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 w-full h-11 rounded-lg text-white font-medium text-sm bg-[#15803D] hover:bg-[#166534] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isLoading && <LoaderCircle className="size-4 animate-spin" />}
              <span>Send 6-digit OTP</span>
            </button>
          </form>
        )}

        {/* ===================== VIEW 3: OTP VERIFICATION ===================== */}
        {state === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="text-left">
            <button
              type="button"
              onClick={() => setState('forgot')}
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 mb-4 transition cursor-pointer"
            >
              <ArrowLeft size={14} /> Change Email
            </button>

            <div className="flex items-center gap-2.5 mb-2">
              <div className="size-8 rounded-lg bg-[#F2F0EB] border border-stone-200 flex items-center justify-center text-stone-700">
                <ShieldCheck size={16} strokeWidth={1.5} />
              </div>
              <h2 className="text-stone-900 text-lg font-medium">Enter OTP code</h2>
            </div>

            <p className="text-stone-500 text-xs leading-relaxed mb-6">
              We sent a 6-digit verification code via email to <strong className="text-stone-800 font-medium">{resetEmail}</strong>.
            </p>

            {/* 6 Segmented OTP Inputs */}
            <div className="flex justify-between items-center gap-2 my-6" onPaste={handleOtpPaste}>
              {otpValues.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (otpInputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="font-mono-tabular size-11 sm:size-12 text-center text-lg font-medium rounded-lg border border-stone-300 focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]/30 outline-none transition-colors bg-[#FAF9F6] focus:bg-white text-stone-900"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={isLoading || otpValues.join('').length !== 6}
              className="w-full h-11 rounded-lg text-white font-medium text-sm bg-[#15803D] hover:bg-[#166534] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading && <LoaderCircle className="size-4 animate-spin" />}
              <span>Verify code</span>
            </button>

            {/* Resend Link + Countdown */}
            <div className="mt-4 text-center">
              {resendCooldown > 0 ? (
                <p className="text-xs text-slate-400">
                  Resend OTP code in <span className="text-slate-700 font-semibold">{resendCooldown}s</span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={isLoading}
                  className="text-xs font-semibold text-green-600 hover:text-green-700 hover:underline inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
                  Resend OTP Code
                </button>
              )}
            </div>
          </form>
        )}

        {/* ===================== VIEW 4: RESET PASSWORD ===================== */}
        {state === 'reset' && (
          <form onSubmit={handleResetPassword} className="text-left">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="size-8 rounded-lg bg-[#F2F0EB] border border-stone-200 flex items-center justify-center text-stone-700">
                <CheckCircle2 size={16} strokeWidth={1.5} />
              </div>
              <h2 className="text-stone-900 text-lg font-medium">New password</h2>
            </div>

            <p className="text-stone-500 text-xs leading-relaxed mb-6">
              Create a new password for <strong className="text-stone-800 font-medium">{resetEmail}</strong>.
            </p>

            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              New password
            </label>
            <div className="flex items-center w-full bg-[#FAF9F6] border border-stone-200 focus-within:border-[#15803D] focus-within:bg-white h-11 rounded-lg overflow-hidden px-3.5 gap-3 transition-colors mb-4">
              <Lock size={16} strokeWidth={1.5} className="text-stone-400 shrink-0" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="At least 6 characters"
                className="border-none outline-none ring-0 w-full bg-transparent text-sm text-stone-800 placeholder-stone-400"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-stone-400 hover:text-stone-600 p-1"
              >
                {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
              </button>
            </div>

            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              Confirm new password
            </label>
            <div className="flex items-center w-full bg-[#FAF9F6] border border-stone-200 focus-within:border-[#15803D] focus-within:bg-white h-11 rounded-lg overflow-hidden px-3.5 gap-3 transition-colors">
              <Lock size={16} strokeWidth={1.5} className="text-stone-400 shrink-0" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Re-enter your password"
                className="border-none outline-none ring-0 w-full bg-transparent text-sm text-stone-800 placeholder-stone-400"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-stone-400 hover:text-stone-600 p-1"
              >
                {showConfirmPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 w-full h-11 rounded-lg text-white font-medium text-sm bg-[#15803D] hover:bg-[#166534] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isLoading && <LoaderCircle className="size-4 animate-spin" />}
              <span>Save and sign in</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
