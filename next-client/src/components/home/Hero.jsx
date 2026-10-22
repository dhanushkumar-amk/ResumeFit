"use client";

import React from 'react';
import ScrollReveal from './ScrollReveal';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import Navbar from '../Navbar';

const Hero = () => {
  const { user } = useSelector((state) => state.auth);

  const logos = [
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 28' height='24'><text y='20' font-family='sans-serif' font-weight='700' font-size='20' fill='%2364748b'>Google</text></svg>",
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 115 28' height='24'><rect y='4' width='8' height='8' fill='%23f25022'/><rect x='10' y='4' width='8' height='8' fill='%237fba00'/><rect y='14' width='8' height='8' fill='%2300a4ef'/><rect x='10' y='14' width='8' height='8' fill='%23ffb900'/><text x='24' y='19' font-family='sans-serif' font-weight='600' font-size='17' fill='%2364748b'>Microsoft</text></svg>",
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 28' height='24'><text y='20' font-family='sans-serif' font-weight='700' font-size='20' fill='%2364748b'>amazon</text></svg>",
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 85 28' height='24'><text y='20' font-family='sans-serif' font-weight='700' font-size='20' fill='%2364748b'>Meta</text></svg>",
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 85 28' height='24'><text y='20' font-family='sans-serif' font-weight='700' font-size='20' fill='%2364748b'>Apple</text></svg>",
  ];

  return (
    <>
      {/* Universal Global Navbar */}
      <Navbar />

      <div className="min-h-screen pb-20">
        {/* Hero Section */}
        <div className="relative flex flex-col items-center justify-center text-sm px-4 md:px-16 lg:px-24 xl:px-40 text-black">
          <div className="absolute top-28 xl:top-10 -z-10 left-1/4 size-72 sm:size-96 xl:size-120 2xl:size-132 bg-green-300 blur-[100px] opacity-30"></div>

          {/* Avatars + Stars */}
          <ScrollReveal animation="fade-down" delay={100}>
          <div className="flex items-center mt-24">
            <div className="flex -space-x-3 pr-3">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200"
                alt="user3"
                className="size-8 object-cover rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
                alt="user1"
                className="size-8 object-cover rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
                alt="user2"
                className="size-8 object-cover rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200"
                alt="user4"
                className="size-8 object-cover rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200"
                alt="user5"
                className="size-8 object-cover rounded-full border-2 border-white"
              />
            </div>

            <div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#16a34a"
                    stroke="#16a34a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-star"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-gray-500 font-medium">
                Loved by 10,000+ happy job seekers
              </p>
            </div>
          </div>
          </ScrollReveal>

          {/* Headline */}
          <ScrollReveal animation="fade-up" delay={200}>
          <h1 className="text-4xl md:text-6xl font-semibold max-w-3xl text-center mt-4 md:leading-[70px]">
            Land Your Dream Job with an{' '}
            <span className="bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
              AI-Powered
            </span>{' '}
            Resume.
          </h1>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={300}>
          <p className="max-w-xl text-center mt-4 text-slate-700">
            Create ATS-friendly resumes tailored to job descriptions in
            seconds. Boost your interview chances effortlessly.
          </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal animation="zoom-in" delay={400}>
          <div className="flex items-center gap-4 mt-6">
            <Link
              href="/app"
              className="bg-green-500 hover:bg-green-600 text-white rounded-full px-9 h-12 flex items-center justify-center font-medium active:scale-95 transition-all text-sm shadow-lg shadow-green-500/25"
            >
              Start Building
            </Link>
            <Link
              href="/pricing"
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-full px-7 h-12 flex items-center justify-center font-medium active:scale-95 transition-all text-sm"
            >
              View Pricing
            </Link>
          </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={500}>
          <p className="text-xs text-slate-500 mt-2">
            No credit card required. Free tier includes 2 tailored runs.
          </p>
          </ScrollReveal>

          {/* Resume Preview Image */}
          <ScrollReveal animation="fade-up" delay={600} className="w-full flex justify-center">
          <div className="relative max-w-5xl w-full mt-12 rounded-2xl border-4 border-white/60 shadow-2xl overflow-hidden bg-slate-900/5 backdrop-blur">
            <img
              src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1600"
              alt="Resume preview"
              className="w-full h-auto object-cover max-h-[520px]"
            />
          </div>
          </ScrollReveal>

          {/* Company Logos */}
          <ScrollReveal animation="fade-up" delay={700} className="w-full">
          <div className="mt-16 text-center w-full">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-6">
              Our candidates get hired at top companies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
              {logos.map((logo, idx) => (
                <img key={idx} src={logo} alt="Company logo" className="h-6 w-auto" />
              ))}
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default Hero;
