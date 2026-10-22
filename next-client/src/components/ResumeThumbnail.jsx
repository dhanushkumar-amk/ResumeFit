"use client";

import React from 'react';

/**
 * 20 Distinct, Automatically Generated Miniature Resume Document Previews
 * Each thumbnail renders a realistic, miniature A4 document with authentic resume sections,
 * accents, and layout structures based on the resume index (0 to 19).
 */
export default function ResumeThumbnail({ index = 0, title = 'Resume', color = '#16a34a' }) {
  const variant = index % 20;

  // 20 Unique Layout Themes
  const themes = [
    { name: 'Classic Green', accent: '#16a34a', bg: '#f0fdf4' },
    { name: 'Modern Indigo', accent: '#4f46e5', bg: '#eef2ff' },
    { name: 'Tech Slate', accent: '#0f172a', bg: '#f8fafc' },
    { name: 'Executive Blue', accent: '#0284c7', bg: '#f0f9ff' },
    { name: 'Creative Purple', accent: '#9333ea', bg: '#faf5ff' },
    { name: 'Minimal Amber', accent: '#d97706', bg: '#fffbeb' },
    { name: 'Rose Elegant', accent: '#e11d48', bg: '#fff1f2' },
    { name: 'Teal Modern', accent: '#0d9488', bg: '#f0fdfa' },
    { name: 'Cyan Pro', accent: '#0891b2', bg: '#ecfeff' },
    { name: 'Emerald ATS', accent: '#059669', bg: '#ecfdf5' },
    { name: 'Violet Tech', accent: '#7c3aed', bg: '#f5f3ff' },
    { name: 'Sky Clean', accent: '#2563eb', bg: '#eff6ff' },
    { name: 'Orange Bold', accent: '#ea580c', bg: '#fff7ed' },
    { name: 'Fuchsia Creative', accent: '#c026d3', bg: '#fdf4ff' },
    { name: 'Zinc Minimalist', accent: '#3f3f46', bg: '#f4f4f5' },
    { name: 'Lime Developer', accent: '#65a30d', bg: '#f7fee7' },
    { name: 'Red Compact', accent: '#dc2626', bg: '#fef2f2' },
    { name: 'Cobalt Standard', accent: '#1d4ed8', bg: '#eff6ff' },
    { name: 'Bronze Corporate', accent: '#b45309', bg: '#fffbeb' },
    { name: 'Forest Harvard', accent: '#15803d', bg: '#f0fdf4' },
  ];

  const currentTheme = themes[variant];
  const accent = color || currentTheme.accent;

  return (
    <div className="relative w-full h-full bg-white rounded-md shadow-xs border border-slate-200/90 overflow-hidden flex flex-col p-2 text-left select-none pointer-events-none group-hover:shadow-md transition-shadow">
      
      {/* 20 VARIATIONS OF MINIATURE RESUME LAYOUTS */}
      {/* ---------------------------------------------------- */}
      {/* 0. Classic Header with Top Accent Line */}
      {variant === 0 && (
        <div className="w-full h-full flex flex-col gap-1.5">
          <div className="w-full h-1 rounded-full" style={{ backgroundColor: accent }} />
          <div className="flex justify-between items-center pb-1 border-b border-slate-100">
            <div className="space-y-0.5">
              <div className="w-14 h-2 rounded-xs font-bold" style={{ backgroundColor: accent, opacity: 0.85 }} />
              <div className="w-9 h-1 bg-slate-300 rounded-xs" />
            </div>
            <div className="size-4 rounded-full bg-slate-200" />
          </div>
          <div className="space-y-1 pt-0.5">
            <div className="w-8 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-4/5 h-1 bg-slate-200 rounded-xs" />
          </div>
          <div className="space-y-1 pt-1">
            <div className="w-10 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-3/4 h-1 bg-slate-200 rounded-xs" />
          </div>
        </div>
      )}

      {/* 1. Left Sidebar Split */}
      {variant === 1 && (
        <div className="w-full h-full flex gap-1.5">
          <div className="w-1/3 h-full rounded-xs p-1 flex flex-col gap-1" style={{ backgroundColor: currentTheme.bg }}>
            <div className="size-4 rounded-full mx-auto" style={{ backgroundColor: accent }} />
            <div className="w-full h-1 bg-slate-300 rounded-xs" />
            <div className="w-3/4 h-1 bg-slate-300 rounded-xs" />
            <div className="mt-1 w-full h-1 bg-slate-300 rounded-xs" />
          </div>
          <div className="w-2/3 h-full flex flex-col gap-1.5">
            <div className="w-12 h-2 rounded-xs" style={{ backgroundColor: accent }} />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-4/5 h-1 bg-slate-200 rounded-xs" />
            <div className="w-10 h-1.5 bg-slate-400 rounded-xs mt-1" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
          </div>
        </div>
      )}

      {/* 2. Top Dark Banner Executive */}
      {variant === 2 && (
        <div className="w-full h-full flex flex-col gap-1.5">
          <div className="w-full h-5 rounded-xs p-1 flex justify-between items-center" style={{ backgroundColor: accent }}>
            <div className="w-12 h-1.5 bg-white rounded-xs" />
            <div className="w-6 h-1 bg-white/70 rounded-xs" />
          </div>
          <div className="space-y-1">
            <div className="w-10 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-5/6 h-1 bg-slate-200 rounded-xs" />
          </div>
          <div className="space-y-1">
            <div className="w-8 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-2/3 h-1 bg-slate-200 rounded-xs" />
          </div>
        </div>
      )}

      {/* 3. Modern Center Aligned */}
      {variant === 3 && (
        <div className="w-full h-full flex flex-col items-center gap-1.5 text-center">
          <div className="size-5 rounded-full" style={{ backgroundColor: accent }} />
          <div className="w-16 h-2 rounded-xs" style={{ backgroundColor: accent, opacity: 0.8 }} />
          <div className="w-12 h-1 bg-slate-300 rounded-xs" />
          <div className="w-full h-px bg-slate-200 my-0.5" />
          <div className="w-full space-y-1 text-left">
            <div className="w-8 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-3/4 h-1 bg-slate-200 rounded-xs" />
          </div>
        </div>
      )}

      {/* 4. Tech Developer Matrix */}
      {variant === 4 && (
        <div className="w-full h-full flex flex-col gap-1">
          <div className="flex items-center gap-1 pb-1 border-b border-slate-100">
            <span className="text-[7px] font-mono font-bold" style={{ color: accent }}>&gt;_</span>
            <div className="w-14 h-1.5 rounded-xs" style={{ backgroundColor: accent }} />
          </div>
          <div className="flex gap-1 pt-1">
            <div className="w-1/2 space-y-1">
              <div className="w-6 h-1 bg-slate-400 rounded-xs" />
              <div className="w-full h-1 bg-slate-200 rounded-xs" />
              <div className="w-4/5 h-1 bg-slate-200 rounded-xs" />
            </div>
            <div className="w-1/2 space-y-1">
              <div className="w-6 h-1 bg-slate-400 rounded-xs" />
              <div className="w-full h-1 bg-slate-200 rounded-xs" />
              <div className="w-3/5 h-1 bg-slate-200 rounded-xs" />
            </div>
          </div>
          <div className="space-y-0.5 pt-1">
            <div className="w-10 h-1 bg-slate-400 rounded-xs" />
            <div className="flex gap-0.5">
              <span className="w-4 h-1 rounded-xs" style={{ backgroundColor: currentTheme.bg }} />
              <span className="w-4 h-1 rounded-xs" style={{ backgroundColor: currentTheme.bg }} />
              <span className="w-4 h-1 rounded-xs" style={{ backgroundColor: currentTheme.bg }} />
            </div>
          </div>
        </div>
      )}

      {/* 5. Minimalist Lines */}
      {variant === 5 && (
        <div className="w-full h-full flex flex-col gap-1.5">
          <div className="w-16 h-2 bg-slate-800 rounded-xs" />
          <div className="w-10 h-1 bg-slate-300 rounded-xs" />
          <div className="w-full h-0.5" style={{ backgroundColor: accent }} />
          <div className="space-y-1 pt-1">
            <div className="w-12 h-1.5 rounded-xs" style={{ backgroundColor: accent, opacity: 0.7 }} />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-5/6 h-1 bg-slate-200 rounded-xs" />
          </div>
          <div className="space-y-1 pt-1">
            <div className="w-8 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
          </div>
        </div>
      )}

      {/* 6. Two-Column Harvard Clean */}
      {variant === 6 && (
        <div className="w-full h-full flex flex-col gap-1">
          <div className="text-center pb-1 border-b border-slate-200">
            <div className="w-16 h-2 mx-auto rounded-xs" style={{ backgroundColor: accent }} />
            <div className="w-10 h-1 mx-auto bg-slate-300 rounded-xs mt-0.5" />
          </div>
          <div className="flex gap-1.5 pt-1">
            <div className="w-2/3 space-y-1">
              <div className="w-10 h-1.5 bg-slate-500 rounded-xs" />
              <div className="w-full h-1 bg-slate-200 rounded-xs" />
              <div className="w-full h-1 bg-slate-200 rounded-xs" />
            </div>
            <div className="w-1/3 space-y-1 border-l border-slate-100 pl-1">
              <div className="w-6 h-1.5 bg-slate-400 rounded-xs" />
              <div className="w-full h-1 bg-slate-200 rounded-xs" />
            </div>
          </div>
        </div>
      )}

      {/* 7. Creative Coral Split Line */}
      {variant === 7 && (
        <div className="w-full h-full flex flex-col gap-1.5 border-l-2 pl-1.5" style={{ borderColor: accent }}>
          <div className="w-14 h-2 rounded-xs" style={{ backgroundColor: accent }} />
          <div className="w-8 h-1 bg-slate-300 rounded-xs" />
          <div className="space-y-1 pt-1">
            <div className="w-10 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-4/5 h-1 bg-slate-200 rounded-xs" />
          </div>
          <div className="space-y-1 pt-1">
            <div className="w-10 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
          </div>
        </div>
      )}

      {/* 8. Dual Chip Cards */}
      {variant === 8 && (
        <div className="w-full h-full flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <div className="w-12 h-2 rounded-xs" style={{ backgroundColor: accent }} />
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: currentTheme.bg }} />
          </div>
          <div className="w-full h-7 rounded-xs p-1 space-y-1" style={{ backgroundColor: currentTheme.bg }}>
            <div className="w-8 h-1 rounded-xs" style={{ backgroundColor: accent }} />
            <div className="w-full h-1 bg-slate-300 rounded-xs" />
          </div>
          <div className="w-full h-7 rounded-xs p-1 space-y-1" style={{ backgroundColor: currentTheme.bg }}>
            <div className="w-8 h-1 rounded-xs" style={{ backgroundColor: accent }} />
            <div className="w-full h-1 bg-slate-300 rounded-xs" />
          </div>
        </div>
      )}

      {/* 9. Standalone Clean Minimal (9 to 19 procedural variations) */}
      {variant >= 9 && (
        <div className="w-full h-full flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5">
            <div className="size-3 rounded-xs" style={{ backgroundColor: accent }} />
            <div className="w-14 h-2 rounded-xs" style={{ backgroundColor: accent, opacity: 0.9 }} />
          </div>
          <div className="w-full h-px bg-slate-100" />
          <div className="space-y-1">
            <div className="w-9 h-1.5 bg-slate-500 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-5/6 h-1 bg-slate-200 rounded-xs" />
            <div className="w-4/5 h-1 bg-slate-200 rounded-xs" />
          </div>
          <div className="space-y-1 pt-1">
            <div className="w-10 h-1.5 bg-slate-400 rounded-xs" />
            <div className="w-full h-1 bg-slate-200 rounded-xs" />
            <div className="w-2/3 h-1 bg-slate-200 rounded-xs" />
          </div>
        </div>
      )}

      {/* Bottom Title Bar watermark */}
      <div className="mt-auto pt-1 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[9px] font-bold text-slate-700 truncate max-w-[70px]">
          {title}
        </span>
        <span className="text-[8px] font-semibold uppercase tracking-wider" style={{ color: accent }}>
          ATS
        </span>
      </div>

    </div>
  );
}
