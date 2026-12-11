"use client";

import { Gauge, FileCode, Palette, MailCheck } from 'lucide-react';
import React from 'react';
import Title from './Title';
import ScrollReveal from './ScrollReveal';

const Features = () => {
  const featuresList = [
    {
      icon: Gauge,
      title: 'ATS Score & Keyword Gap',
      description:
        'Audit your resume against any job description to see your match score, matched skills, and missing keywords before you apply.',
    },
    {
      icon: MailCheck,
      title: 'Tailored Cover Letters',
      description:
        'Generate and edit a 1-page printable cover letter matched to your resume, target role, and preferred tone.',
    },
    {
      icon: FileCode,
      title: 'Printable A4 & LaTeX Export',
      description:
        'Export crisp A4 PDFs with working hyperlinks or download clean .tex source ready for Overleaf and pdflatex.',
    },
    {
      icon: Palette,
      title: 'Four Structured Templates',
      description:
        'Switch between Classic, Modern, Minimal, and Photo layouts with custom accent colors and automatic page partitioning.',
    },
  ];

  return (
    <section
      id="features"
      className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 border-t border-stone-200/80 scroll-mt-12"
    >
      <ScrollReveal>
        <Title
          title="Everything needed for an application"
          description="Built around real A4 documents, verifiable keyword matching, and clean export formats."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {featuresList.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <ScrollReveal key={feature.title} delay={idx * 60}>
              <div className="h-full bg-white border border-stone-200/90 rounded-xl p-6 flex flex-col gap-3">
                <div className="size-9 rounded-lg bg-[#F2F0EB] border border-stone-200/80 flex items-center justify-center text-stone-700">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-medium text-[#171614] mt-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};

export default Features;
