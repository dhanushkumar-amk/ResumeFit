"use client";

import React from 'react';
import toast, { resolveValue } from 'react-hot-toast';

export default function CustomToast({ t }) {
  const raw = resolveValue(t.message, t);

  let title = 'Notification';
  let description = '';

  if (typeof raw === 'object' && raw !== null) {
    title = raw.title || (t.type === 'error' ? 'Something went wrong' : 'Successfully saved!');
    description = raw.description || raw.message || '';
  } else if (typeof raw === 'string') {
    const lower = raw.toLowerCase();
    if (t.type === 'error') {
      title = 'Something went wrong';
      description = raw;
    } else if (t.type === 'loading') {
      title = 'Please wait...';
      description = raw || 'Processing your request.';
    } else if (lower.includes('otp') || lower.includes('verification code')) {
      title = lower.includes('verif') ? 'OTP Verified!' : 'OTP Code Sent!';
      description = raw;
    } else if (lower.includes('password')) {
      title = 'Password Updated!';
      description = raw;
    } else if (lower.includes('link') || lower.includes('public') || lower.includes('visibility')) {
      title = 'Successfully saved!';
      description = 'Anyone with a link can now view this file.';
    } else if (lower.includes('private')) {
      title = 'Successfully saved!';
      description = 'Your resume is now private and viewable only by you.';
    } else if (lower.includes('delete')) {
      title = 'Resume deleted';
      description = raw;
    } else if (lower.includes('creat')) {
      title = 'Resume created!';
      description = raw;
    } else if (lower.includes('upload')) {
      title = 'Resume uploaded!';
      description = raw;
    } else if (lower.includes('login') || lower.includes('welcome') || lower.includes('account created')) {
      title = 'Welcome to ResumeFit!';
      description = raw;
    } else {
      title = 'Successfully saved!';
      description = raw;
    }
  }

  const renderIcon = () => {
    if (t.type === 'error') {
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-0.5">
          <circle cx="9" cy="9" r="7.5" stroke="#EF4444" strokeWidth="1.5" />
          <path d="M9 5.5V9.5" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9" cy="12.5" r="0.75" fill="#EF4444" />
        </svg>
      );
    }
    if (t.type === 'loading') {
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-spin shrink-0 mt-0.5">
          <circle cx="9" cy="9" r="7" stroke="#E2E8F0" strokeWidth="2" />
          <path d="M9 2a7 7 0 0 1 7 7" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    }
    // Success / default
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-0.5">
        <path d="M16.5 8.31V9a7.5 7.5 0 1 1-4.447-6.855M16.5 3 9 10.508l-2.25-2.25" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  };

  return (
    <div
      style={{
        opacity: t.visible ? 1 : 0,
        transform: t.visible ? 'scale(1)' : 'scale(0.96)',
        transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="bg-white inline-flex space-x-3 p-3 text-sm rounded border border-gray-200 shadow-md min-w-[290px] max-w-sm items-start pointer-events-auto"
    >
      {renderIcon()}
      <div className="flex-1 pr-2">
        <h3 className="text-slate-700 font-medium leading-snug">{title}</h3>
        {description ? <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">{description}</p> : null}
      </div>
      <button
        type="button"
        onClick={() => toast.dismiss(t.id)}
        aria-label="close"
        className="cursor-pointer mb-auto text-slate-400 hover:text-slate-600 active:scale-95 transition p-0.5 -mr-1 -mt-0.5 shrink-0"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect y="12.532" width="17.498" height="2.1" rx="1.05" transform="rotate(-45.74 0 12.532)" fill="currentColor" fillOpacity=".7" />
          <rect x="12.531" y="13.914" width="17.498" height="2.1" rx="1.05" transform="rotate(-135.74 12.531 13.914)" fill="currentColor" fillOpacity=".7" />
        </svg>
      </button>
    </div>
  );
}
