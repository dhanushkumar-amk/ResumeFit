"use client";

import React from 'react';
import ScrollReveal from './ScrollReveal';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
                  className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[1]"
                />
                <img
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
                  alt="user1"
                  className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[2]"
                />
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
                  alt="user2"
                  className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[3]"
                />
                <img
                  src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200"
                  alt="user4"
                  className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[4]"
                />
                <img
                  src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200"
                  alt="user5"
                  className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[5]"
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
                <p className="text-sm text-gray-700">Used by freshers &amp; developers across India</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Headline */}
          <ScrollReveal animation="fade-up" delay={200} className="w-full flex justify-center">
            <h1 className="text-5xl md:text-6xl font-semibold max-w-5xl text-center mt-4 md:leading-[70px]">
              Tailor your resume to any job in{' '}
              <span className="bg-gradient-to-r from-green-700 to-green-600 bg-clip-text text-transparent text-nowrap">
                60 seconds.
              </span>
            </h1>
          </ScrollReveal>

          {/* Subtitle */}
          <ScrollReveal animation="fade-up" delay={300}>
            <p className="max-w-xl text-center text-base my-7 text-slate-600">
              Get an instant ATS match score with missing keyword chips, a tailored resume, and a matching cover letter delivered as a clean LaTeX-built PDF. No signup trap.
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal animation="fade-up" delay={400}>
            <div className="flex items-center gap-4">
              <Link
                href="/app"
                className="bg-green-500 hover:bg-green-600 text-white rounded-full px-9 h-12 m-1 ring-offset-2 ring-1 ring-green-400 flex items-center transition-colors font-medium active:scale-95"
              >
                <span>Tailor your resume</span>
                <ArrowRight className="ml-1.5 size-4" />
              </Link>
              <Link
                href="/pricing"
                className="flex items-center gap-2 border border-slate-400 hover:bg-green-50 transition rounded-full px-7 h-12 text-slate-700 active:scale-95 font-medium"
              >
                <span>View pricing</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Trusted Companies Logos (No clipboard image) */}
          <ScrollReveal animation="fade-up" delay={500} className="w-full flex flex-col items-center">
            <p className="py-6 text-slate-600 mt-14">Trusted by job seekers placed at leading tech companies</p>

            <div
              className="flex flex-wrap justify-between max-sm:justify-center items-center gap-6 max-w-3xl w-full mx-auto py-4 opacity-80"
              id="logo-container"
            >
              {logos.map((logo, index) => (
                <img key={index} src={logo} alt="company logo" className="h-6 w-auto max-w-xs" />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default Hero;
