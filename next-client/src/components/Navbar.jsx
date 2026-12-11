"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { logout } from '../store/authSlice';
import { Sparkles, Menu, X, Coins, User, LogOut, CheckCircle2, LayoutDashboard, MailCheck } from 'lucide-react';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const logoutUser = () => {
    setProfileDropdownOpen(false);
    router.push('/');
    dispatch(logout());
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';
  const isHomePage = pathname === '/';
  const isAtsPage = pathname === '/ats-score';

  // =========================================================================
  // 1. AUTHENTICATED USER NAVBAR (Matches exact Home UI dimensions & styling)
  // Clean: Credits, ATS Checker, "Go to Premium", and Avatar with Dropdown
  // =========================================================================
  if (user) {
    return (
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 print:hidden no-print">
        <nav className="flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm">
          {/* Logo & Navigation Links */}
          <div className="flex items-center gap-6">
            <Link href="/app" className="flex items-center gap-2 shrink-0">
              <img src="/logo.svg" alt="ResumeFit" className="h-11 w-auto" />
            </Link>

            <div className="hidden md:flex items-center gap-4 text-xs font-medium text-slate-600">
              <Link
                href="/app"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors ${
                  pathname === '/app' ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <LayoutDashboard size={13} />
                <span>Dashboard</span>
              </Link>
              <Link
                href="/app/cover-letters"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors ${
                  pathname?.startsWith('/app/cover-letter') ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <MailCheck size={13} className="text-blue-600" />
                <span>Cover Letters</span>
              </Link>
              <Link
                href="/ats-score"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors ${
                  isAtsPage ? 'bg-green-50 text-green-700 font-semibold border border-green-200' : 'hover:text-green-600 hover:bg-green-50/50'
                }`}
              >
                <CheckCircle2 size={13} className="text-green-600" />
                <span>ATS Checker</span>
              </Link>
            </div>
          </div>

          {/* Right Action Items: Credits, Go to Premium, Avatar Dropdown */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Credits Icon with Number */}
            <div
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
              title="Credits remaining"
            >
              <Coins size={14} className="text-amber-500 shrink-0" />
              <span>{user.credits !== undefined ? user.credits : 2}</span>
              <span className="text-slate-500 font-normal text-[11px] hidden sm:inline">Credits</span>
            </div>

            {/* Go to Premium Button */}
            <Link
              href="/app?pricing=true"
              className="px-6 py-2 bg-green-500 hover:bg-green-600 active:scale-95 transition-all rounded-full text-white text-xs font-semibold shadow-sm shadow-green-500/20 flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Sparkles size={13} className="text-white" />
              <span>Go to Premium</span>
            </Link>

            {/* Profile Avatar with Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="size-9 rounded-full bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold text-xs flex items-center justify-center transition-all shadow-sm shadow-green-500/25 ring-2 ring-white hover:ring-green-300 cursor-pointer select-none"
                aria-label="User profile menu"
                aria-expanded={profileDropdownOpen}
              >
                {userInitial}
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-50 transition-all">
                  {/* User Info Header */}
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {user?.name || 'User Account'}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {user?.email}
                    </p>
                  </div>

                  {/* Dropdown Options */}
                  <div className="py-1">
                    <Link
                      href="/app"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-green-600 transition"
                    >
                      <LayoutDashboard size={14} className="text-slate-400" />
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      href="/ats-score"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-green-600 transition"
                    >
                      <CheckCircle2 size={14} className="text-green-600" />
                      <span>ATS Score Checker</span>
                    </Link>
                    <Link
                      href="/app/profile"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-green-600 transition"
                    >
                      <User size={14} className="text-slate-400" />
                      <span>View Profile</span>
                    </Link>
                  </div>

                  {/* Logout Item */}
                  <div className="pt-1 border-t border-slate-100">
                    <button
                      onClick={logoutUser}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
                    >
                      <LogOut size={14} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>
      </header>
    );
  }

  // =========================================================================
  // 2. PUBLIC MARKETING NAVBAR (Non-logged in visitors)
  // Exact UI from user screenshot: Home, Features, ATS Checker, Testimonials, Pricing, Contact, Login, Get started
  // =========================================================================
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <nav className="flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img src="/logo.svg" alt="ResumeFit" className="h-11 w-auto" />
        </Link>

        {/* Center Marketing Links */}
        <div className="hidden md:flex items-center gap-7 transition duration-300 font-medium text-slate-700 text-sm">
          <Link
            href={isHomePage ? '#' : '/'}
            className="hover:text-green-600 transition"
          >
            Home
          </Link>

          <a
            href={isHomePage ? '#features' : '/#features'}
            className="hover:text-green-600 transition"
          >
            Features
          </a>

          <Link
            href="/ats-score"
            className={'hover:text-green-600 transition flex items-center gap-1 ' + (isAtsPage ? 'text-green-600 font-semibold' : '')}
          >
            <span>ATS Checker</span>
            <span className="px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-green-100 text-green-700 rounded-full">New</span>
          </Link>

          <a
            href={isHomePage ? '#testimonials' : '/#testimonials'}
            className="hover:text-green-600 transition"
          >
            Testimonials
          </a>

          <a
            href={isHomePage ? '#pricing' : '/pricing'}
            className={'transition hover:text-green-600 ' + (pathname === '/pricing' ? 'text-green-600 font-semibold' : '')}
          >
            Pricing
          </a>

          <Link
            href="/contact"
            className={'hover:text-green-600 transition ' + (pathname === '/contact' ? 'text-green-600 font-semibold' : '')}
          >
            Contact
          </Link>
        </div>

        {/* Right Action: Login / Register */}
        <div className="flex items-center gap-2">
          <Link
            href="/app?state=login"
            className="hidden md:block px-6 py-2 border border-slate-300 active:scale-95 hover:bg-slate-50 transition-all rounded-full text-slate-700 hover:text-slate-900 text-xs font-semibold"
          >
            Login
          </Link>
          <Link
            href="/app?state=register"
            className="hidden md:block px-6 py-2 bg-green-500 hover:bg-green-600 active:scale-95 transition-all rounded-full text-white text-xs font-semibold shadow-sm shadow-green-500/20"
          >
            Get started
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-1 text-slate-700 hover:text-slate-900"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-down Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 flex flex-col gap-3 text-sm font-medium">
          <Link href="/" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">Home</Link>
          <a href="/#features" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">Features</a>
          <Link href="/ats-score" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600 flex items-center justify-between">
            <span>ATS Checker</span>
            <span className="px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-green-100 text-green-700 rounded-full">New</span>
          </Link>
          <a href="/#testimonials" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">Testimonials</a>
          <a href={isHomePage ? '#pricing' : '/pricing'} onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">Pricing</a>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">Contact</Link>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/app?state=login"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center py-2 rounded-full border border-slate-300 text-slate-700 text-xs font-semibold"
            >
              Login
            </Link>
            <Link
              href="/app?state=register"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center py-2 rounded-full bg-green-500 text-white text-xs font-semibold"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
