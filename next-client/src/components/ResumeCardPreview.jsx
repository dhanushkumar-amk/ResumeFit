"use client";

import FormattedText from "./FormattedText";
import React from 'react';
import ClassicTemplate from './templates/ClassicTemplate';
import ModernTemplate from './templates/ModernTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import MinimalImageTemplate from './templates/MinimalImageTemplate';

/**
 * Renders the actual resume template format that the resume uses inside,
 * scaled down into a large, crisp, high-fidelity card preview format.
 */
export default function ResumeCardPreview({ resume }) {
  const template = resume?.template || 'classic';
  const accentColor = resume?.accent_color || '#1F2937';

  // Real data with fallback samples so empty resumes still show their template structure
  const previewData = {
    personal_info: {
      full_name: resume?.personal_info?.full_name || resume?.title || 'Candidate Name',
      profession: resume?.personal_info?.profession || 'Software Professional',
      email: resume?.personal_info?.email || 'contact@example.com',
      phone: resume?.personal_info?.phone || '+91 98765 43210',
      location: resume?.personal_info?.location || 'Coimbatore, India',
      linkedin: resume?.personal_info?.linkedin || '',
      linkedin_username: resume?.personal_info?.linkedin_username || '',
      website: resume?.personal_info?.website || '',
      website_name: resume?.personal_info?.website_name || '',
      github: resume?.personal_info?.github || '',
      github_username: resume?.personal_info?.github_username || '',
      image: resume?.personal_info?.image || '',
    },
    professional_summary:
      resume?.professional_summary ||
      'Dedicated specialist with expertise in building scalable, production-grade web applications and high-impact software architectures.',
    skills:
      resume?.skills && resume.skills.length > 0
        ? resume.skills
        : [
            { category: 'Frontend', skills: ['React', 'Next.js', 'TailwindCSS'] },
            { category: 'Backend', skills: ['Node.js', 'TypeScript', 'Python'] },
          ],
    experience:
      resume?.experience && resume.experience.length > 0
        ? resume.experience
        : [
            {
              company: 'Tech Solutions Inc.',
              position: 'Senior Software Engineer',
              start_date: '2023-01',
              end_date: '',
              is_current: true,
              description: 'Led end-to-end frontend architecture, improving web performance and application accessibility.',
            },
            {
              company: 'Digital Systems',
              position: 'Frontend Developer',
              start_date: '2021-06',
              end_date: '2022-12',
              is_current: false,
              description: 'Engineered responsive interfaces and client integrations across multiple microservices.',
            },
          ],
    education:
      resume?.education && resume.education.length > 0
        ? resume.education
        : [
            {
              institution: 'PSG College of Technology',
              degree: 'Bachelor of Engineering',
              field: 'Computer Science',
              graduation_date: '2021-05',
              gpa: '8.8',
            },
          ],
    project:
      resume?.project && resume.project.length > 0
        ? resume.project
        : [
            {
              name: 'ATS Resume Match Engine',
              type: 'Fullstack Project',
              description: 'AI-assisted resume optimizer scoring keyword relevancy with real-time PDF generation.',
            },
          ],
    achievements: resume?.achievements || [],
    certificates: resume?.certificates || [],
    languages: resume?.languages || [],
    hobbies: resume?.hobbies || [],
  };

  const renderTemplate = () => {
    switch (template) {
      case 'modern':
        return <ModernTemplate data={previewData} accentColor={accentColor} />;
      case 'minimal':
        return <MinimalTemplate data={previewData} accentColor={accentColor} />;
      case 'minimal-image':
        return <MinimalImageTemplate data={previewData} accentColor={accentColor} />;
      default:
        return <ClassicTemplate data={previewData} accentColor={accentColor} />;
    }
  };

  return (
    <div className="relative w-full h-full bg-white rounded-lg overflow-hidden select-none pointer-events-none">
      {/* 
        Scaled down A4 container:
        Optimized scale factor (0.31) for large, readable card dimensions.
      */}
      <div
        className="origin-top-left"
        style={{
          width: '780px',
          minHeight: '1100px',
          transform: 'scale(0.31)',
          WebkitTransform: 'scale(0.31)',
        }}
      >
        {renderTemplate()}
      </div>

      {/* Subtle template watermark badge */}
      <div className="absolute bottom-2 right-2 z-10 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider text-slate-600 border border-slate-200 shadow-xs">
        {template}
      </div>
    </div>
  );
}
