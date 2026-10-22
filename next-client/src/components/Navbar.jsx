"use client";

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { logout } from '../store/authSlice';
import { Sparkles, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const logoutUser = () => {
    router.push('/');
    dispatch(logout());
  };

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';
  const isHomePage = pathname === '/';

  // =========================================================================
  // 1. AUTHENTICATED USER NAVBAR (Shown whenever user is logged in)
  // No marketing links (Home, Features, Testimonials, Contact) for logged-in users!
  // Shows: Logo, Plan/Credits, "Go to Premium" (opens inline), Profile, Logout.
  // =========================================================================
  if (user) {
    return (
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-xs">
        <nav className="flex items-center justify-between w-full py-3 px-4 sm:px-8 lg:px-12 text-sm max-w-7xl mx-auto">
          {/* Logo */}
          <Link href="/app" className="flex items-center gap-2 shrink-0">
            <img src="/logo.svg" alt="ResumeFit" className="h-9 w-auto" />
          </Link>

          {/* Right Controls: Plan & Credits, Go to Premium (inline), User Profile, Logout */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Free Plan & Credits Left */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/90 border border-slate-200 text-xs">
              <span className="size-2 rounded-full bg-emerald-500"></span>
              <span className="font-semibold text-slate-800">Free Tier</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-600 font-medium">2 Credits Left</span>
            </div>

            {/* Go to Premium Button (Loads pricing inline inside the dashboard) */}
            <Link
              href="/app?pricing=true"
              className="px-4 py-1.5 bg-green-600 hover:bg-green-700 active:scale-95 transition-all rounded-full text-xs font-semibold text-white shadow-sm shadow-green-600/20 flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Sparkles size={13} className="text-white" />
              <span>Go to Premium</span>
            </Link>

            {/* User Profile Badge */}
            <Link
              href="/app/profile"
              className={
                'flex items-center gap-2 hover:opacity-85 transition rounded-full p-1 pr-3 border ' +
                (pathname === '/app/profile'
                  ? 'border-green-600 bg-green-50/50'
                  : 'border-slate-200 hover:bg-slate-50')
              }
              title="Profile & Settings"
            >
              <div className="size-7 rounded-full bg-green-50 border border-green-200 text-green-700 flex items-center justify-center font-bold text-xs select-none">
                {userInitial}
              </div>
              <span className="text-xs font-semibold text-slate-700 max-w-[120px] truncate max-sm:hidden">
                Hi, {user.name}
              </span>
            </Link>

            {/* Logout Action */}
            <button
              onClick={logoutUser}
              className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 px-4 py-1.5 rounded-full active:scale-95 transition-all text-xs font-medium text-slate-600 cursor-pointer"
            >
              Logout
            </button>
          </div>
        </nav>
      </header>
    );
  }

  // =========================================================================
  // 2. PUBLIC MARKETING NAVBAR (Shown only to non-logged-in visitors)
  // Exact UI from user screenshot: Home, Features, Testimonials, Pricing, Contact, Login, Get started
  // =========================================================================
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <nav className="flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img src="/logo.svg" alt="ResumeFit" className="h-11 w-auto" />
        </Link>

        {/* Center Marketing Links */}
        <div className="hidden md:flex items-center gap-8 transition duration-300 font-medium text-slate-700 text-sm">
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
