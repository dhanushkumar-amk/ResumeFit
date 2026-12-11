"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { logout } from '../store/authSlice';
import { Menu, X, Coins, User, LogOut, CheckCircle2, LayoutDashboard, MailCheck, Briefcase } from 'lucide-react';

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

  if (user) {
    return (
      <header className="sticky top-0 z-50 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-zinc-200/80 print:hidden no-print">
        <nav className="flex items-center justify-between w-full h-16 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto text-sm">
          <div className="flex items-center gap-8">
            <Link href="/app" className="flex items-center gap-2 shrink-0">
              <img src="/logo.svg" alt="ResumeFit" className="h-9 w-auto" />
            </Link>

            <div className="hidden md:flex items-center gap-1 text-[13px] font-medium text-zinc-600">
              <Link
                href="/app"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
                  pathname === '/app'
                    ? 'bg-zinc-200/70 text-zinc-900'
                    : 'hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                <LayoutDashboard size={16} strokeWidth={1.5} className="text-zinc-500" />
                <span>Dashboard</span>
              </Link>
              <Link
                href="/app/cover-letters"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
                  pathname?.startsWith('/app/cover-letter')
                    ? 'bg-zinc-200/70 text-zinc-900'
                    : 'hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                <MailCheck size={16} strokeWidth={1.5} className="text-zinc-500" />
                <span>Cover Letters</span>
              </Link>
              <Link
                href="/ats-score"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
                  isAtsPage
                    ? 'bg-zinc-200/70 text-zinc-900'
                    : 'hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                <CheckCircle2 size={16} strokeWidth={1.5} className="text-zinc-500" />
                <span>ATS Checker</span>
              </Link>
              <Link
                href="/app/applications"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
                  pathname?.startsWith('/app/applications')
                    ? 'bg-zinc-200/70 text-zinc-900'
                    : 'hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                <Briefcase size={16} strokeWidth={1.5} className="text-zinc-500" />
                <span>Applications</span>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-zinc-200/90 text-xs font-medium text-zinc-700"
              title="Credits remaining"
            >
              <Coins size={15} strokeWidth={1.5} className="text-zinc-500 shrink-0" />
              <span className="font-mono-tabular font-medium text-zinc-900">
                {user.credits !== undefined ? user.credits : 2}
              </span>
              <span className="text-zinc-500 hidden sm:inline">credits</span>
            </div>

            <Link
              href="/app?pricing=true"
              className="px-4 py-2 bg-[#09090B] hover:bg-zinc-800 transition-colors rounded-lg text-white text-xs font-medium shrink-0"
            >
              Upgrade plan
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="size-9 rounded-lg bg-zinc-200/80 hover:bg-zinc-200 text-zinc-800 font-medium text-xs flex items-center justify-center transition-colors border border-zinc-300/70 select-none"
                aria-label="User profile menu"
                aria-expanded={profileDropdownOpen}
              >
                {userInitial}
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-zinc-200/90 py-1.5 z-50">
                  <div className="px-4 py-2.5 border-b border-zinc-100">
                    <p className="text-xs font-medium text-zinc-900 truncate">
                      {user?.name || 'Account'}
                    </p>
                    <p className="text-[11px] text-zinc-500 truncate mt-0.5">
                      {user?.email}
                    </p>
                  </div>

                  <div className="py-1">
                    <Link
                      href="/app"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 transition-colors"
                    >
                      <LayoutDashboard size={15} strokeWidth={1.5} className="text-zinc-400" />
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      href="/app/cover-letters"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 transition-colors"
                    >
                      <MailCheck size={15} strokeWidth={1.5} className="text-zinc-400" />
                      <span>Cover Letters</span>
                    </Link>
                    <Link
                      href="/app/applications"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 transition-colors"
                    >
                      <Briefcase size={15} strokeWidth={1.5} className="text-zinc-400" />
                      <span>Applications</span>
                    </Link>
                    <Link
                      href="/ats-score"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 transition-colors"
                    >
                      <CheckCircle2 size={15} strokeWidth={1.5} className="text-zinc-400" />
                      <span>ATS Score Checker</span>
                    </Link>
                    <Link
                      href="/app/profile"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 transition-colors"
                    >
                      <User size={15} strokeWidth={1.5} className="text-zinc-400" />
                      <span>Profile & Settings</span>
                    </Link>
                  </div>

                  <div className="pt-1 border-t border-zinc-100">
                    <button
                      onClick={logoutUser}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-red-600 hover:bg-red-50/70 transition-colors"
                    >
                      <LogOut size={15} strokeWidth={1.5} />
                      <span>Log out</span>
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

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-zinc-200/80">
      <nav className="flex items-center justify-between w-full h-16 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto text-sm">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img src="/logo.svg" alt="ResumeFit" className="h-9 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-7 font-medium text-zinc-600 text-[13px]">
          <Link href={isHomePage ? '#' : '/'} className="hover:text-zinc-900 transition-colors">
            Home
          </Link>
          <a href={isHomePage ? '#features' : '/#features'} className="hover:text-zinc-900 transition-colors">
            Features
          </a>
          <Link
            href="/ats-score"
            className={`hover:text-zinc-900 transition-colors ${isAtsPage ? 'text-zinc-900' : ''}`}
          >
            ATS Checker
          </Link>
          <a href={isHomePage ? '#testimonials' : '/#testimonials'} className="hover:text-zinc-900 transition-colors">
            Reviews
          </a>
          <a
            href={isHomePage ? '#pricing' : '/pricing'}
            className={`hover:text-zinc-900 transition-colors ${pathname === '/pricing' ? 'text-zinc-900' : ''}`}
          >
            Pricing
          </a>
          <Link
            href="/contact"
            className={`hover:text-zinc-900 transition-colors ${pathname === '/contact' ? 'text-zinc-900' : ''}`}
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/app?state=login"
            className="hidden md:block text-[13px] font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/app?state=register"
            className="hidden md:block px-4 py-2 bg-[#15803D] hover:bg-[#166534] transition-colors rounded-lg text-white text-[13px] font-medium"
          >
            Start free
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-1.5 text-zinc-700 hover:text-zinc-900 rounded-lg"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-zinc-200/80 bg-[#FAFAFA] px-6 py-4 flex flex-col gap-3 text-sm font-medium text-zinc-700">
          <Link href="/" onClick={() => setMenuOpen(false)} className="hover:text-zinc-900">Home</Link>
          <a href="/#features" onClick={() => setMenuOpen(false)} className="hover:text-zinc-900">Features</a>
          <Link href="/ats-score" onClick={() => setMenuOpen(false)} className="hover:text-zinc-900">ATS Checker</Link>
          <a href="/#testimonials" onClick={() => setMenuOpen(false)} className="hover:text-zinc-900">Reviews</a>
          <a href={isHomePage ? '#pricing' : '/pricing'} onClick={() => setMenuOpen(false)} className="hover:text-zinc-900">Pricing</a>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="hover:text-zinc-900">Contact</Link>
          <div className="pt-3 border-t border-zinc-200 flex items-center gap-3">
            <Link
              href="/app?state=login"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center py-2 rounded-lg border border-zinc-300 text-zinc-800 text-xs font-medium"
            >
              Log in
            </Link>
            <Link
              href="/app?state=register"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center py-2 rounded-lg bg-[#15803D] text-white text-xs font-medium"
            >
              Start free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
