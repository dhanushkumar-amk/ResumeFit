"use client";

import React, { useRef, useState, useEffect } from 'react';
import ClassicTemplate from './templates/ClassicTemplate';
import ModernTemplate from './templates/ModernTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import MinimalImageTemplate from './templates/MinimalImageTemplate';

const ResumePreview = ({ data, template, accentColor, classes = "" }) => {
  const measureRef = useRef(null);
  const [pages, setPages] = useState([data]);

  const renderTemplate = (pageData, isFirstPage, pageNumber) => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={pageData} accentColor={accentColor} isFirstPage={isFirstPage} pageNumber={pageNumber} />;
      case "minimal":
        return <MinimalTemplate data={pageData} accentColor={accentColor} isFirstPage={isFirstPage} pageNumber={pageNumber} />;
      case "minimal-image":
        return <MinimalImageTemplate data={pageData} accentColor={accentColor} isFirstPage={isFirstPage} pageNumber={pageNumber} />;
      default:
        return <ClassicTemplate data={pageData} accentColor={accentColor} isFirstPage={isFirstPage} pageNumber={pageNumber} />;
    }
  };

  useEffect(() => {
    if (!data) return;

    const partitionData = () => {
      // Standard A4 at 96 DPI: 794px width x 1123px height
      // With 0.6in (58px) top and bottom margins, usable height is ~960px.
      const USABLE_PAGE_HEIGHT = 970;

      if (!measureRef.current) {
        setPages([data]);
        return;
      }

      const container = measureRef.current;
      const totalMeasuredHeight = container.offsetHeight || 0;

      // If total content fits on 1 page with margins, no split needed
      if (totalMeasuredHeight <= USABLE_PAGE_HEIGHT) {
        setPages([data]);
        return;
      }

      // Measure sections from the hidden container
      const headerEl = container.querySelector('header');
      const headerHeight = headerEl ? (headerEl.offsetHeight + 24) : 150;

      const summaryEl = container.querySelector('.resume-summary');
      const summaryHeight = summaryEl ? (summaryEl.offsetHeight + 18) : (data.professional_summary ? 90 : 0);

      // Measure experience items
      const expItems = container.querySelectorAll('.experience-item');
      const expHeights = Array.from(expItems).map(el => (el.offsetHeight || 0) + 14);

      // Measure project items
      const projItems = container.querySelectorAll('.project-item');
      const projHeights = Array.from(projItems).map(el => (el.offsetHeight || 0) + 14);

      // Measure education items
      const eduItems = container.querySelectorAll('.education-item');
      const eduHeights = Array.from(eduItems).map(el => (el.offsetHeight || 0) + 12);

      // Measure skills section
      const skillsEl = container.querySelector('.skill-group');
      const skillsHeight = skillsEl ? skillsEl.offsetHeight : (data.skills?.length ? 75 : 0);

      // Measure achievements items
      const achItems = container.querySelectorAll('.achievement-item');
      const achHeights = Array.from(achItems).map(el => (el.offsetHeight || 0) + 8);

      // Measure certificates items
      const certItems = container.querySelectorAll('.certificate-item');
      const certHeights = Array.from(certItems).map(el => (el.offsetHeight || 0) + 8);

      // Measure languages & hobbies
      const langEl = container.querySelector('.resume-languages');
      const langHeight = langEl ? (langEl.offsetHeight + 30) : (data.languages?.length ? 45 : 0);

      const hobbyEl = container.querySelector('.resume-hobbies');
      const hobbyHeight = hobbyEl ? (hobbyEl.offsetHeight + 30) : (data.hobbies?.length ? 45 : 0);

      const createEmptyPage = (personalInfo) => ({
        personal_info: personalInfo,
        professional_summary: '',
        experience: [],
        project: [],
        education: [],
        skills: [],
        achievements: [],
        certificates: [],
        languages: [],
        hobbies: []
      });

      const pagesList = [];
      let currentPage = createEmptyPage(data.personal_info);
      let currentHeight = headerHeight;

      // 1. Summary
      if (data.professional_summary) {
        if (currentHeight + summaryHeight > USABLE_PAGE_HEIGHT && currentHeight > 100) {
          pagesList.push(currentPage);
          currentPage = createEmptyPage(data.personal_info);
          currentHeight = 0;
        }
        currentPage.professional_summary = data.professional_summary;
        currentHeight += summaryHeight;
      }

      // 2. Experience
      if (data.experience && data.experience.length > 0) {
        for (let i = 0; i < data.experience.length; i++) {
          const h = expHeights[i] || 110;
          const extraHeading = currentPage.experience.length === 0 ? 35 : 0;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.experience.push(data.experience[i]);
          currentHeight += h + (currentPage.experience.length === 1 ? 35 : 0);
        }
      }

      // 3. Projects (with smart splitting of bullet points across pages)
      if (data.project && data.project.length > 0) {
        for (let i = 0; i < data.project.length; i++) {
          const proj = data.project[i];
          const rawLines = proj.description ? proj.description.split('\n') : [];
          // Filter out empty trailing lines for measurement
          const lines = rawLines.filter(l => l.trim() !== '');

          const headerH = (proj.live_link || proj.code_link) ? 52 : 36;
          const lineHeights = lines.map(line => Math.max(22, Math.ceil(line.length / 75) * 18));
          const totalBulletsH = lineHeights.reduce((a, b) => a + b, 0);
          const measuredH = projHeights[i] || (headerH + totalBulletsH + 12);
          const totalProjH = Math.max(measuredH, headerH + totalBulletsH + 12);

          const extraHeading = currentPage.project.length === 0 ? 35 : 0;
          const spaceAvailable = USABLE_PAGE_HEIGHT - currentHeight - extraHeading;

          // Case 1: Entire project fits on current page
          if (totalProjH <= spaceAvailable) {
            currentPage.project.push(proj);
            currentHeight += totalProjH + extraHeading;
            continue;
          }

          // Case 2: Project doesn't fit entirely on current page.
          // Check if at least header + at least 1-2 bullet points can fit
          const minRequiredSpace = headerH + (lineHeights[0] || 25);

          if (spaceAvailable >= minRequiredSpace && lines.length > 1) {
            // Split bullet points across pages
            let usedSpace = headerH;
            let page1Lines = [];
            let page2Lines = [];

            for (let j = 0; j < lines.length; j++) {
              const lh = lineHeights[j];
              if (usedSpace + lh <= spaceAvailable) {
                page1Lines.push(lines[j]);
                usedSpace += lh;
              } else {
                page2Lines.push(lines[j]);
              }
            }

            if (page1Lines.length > 0 && page2Lines.length > 0) {
              // Part 1 on current page
              currentPage.project.push({
                ...proj,
                description: page1Lines.join('\n')
              });
              currentHeight += usedSpace + extraHeading;

              // Break to next page
              pagesList.push(currentPage);
              currentPage = createEmptyPage(data.personal_info);
              currentHeight = 0;

              // Part 2 on next page marked as continued (do NOT repeat project title/links)
              const part2Height = page2Lines.reduce((acc, l) => acc + Math.max(22, Math.ceil(l.length / 75) * 18), 0) + 12;
              currentPage.project.push({
                ...proj,
                isContinued: true,
                description: page2Lines.join('\n')
              });
              currentHeight += part2Height;
              continue;
            }
          }

          // Case 3: Cannot fit header + minimum points on current page.
          // Move entire project to next page to avoid orphan headers
          if (currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }

          // Check if it fits on fresh page or needs splitting there
          const newSpace = USABLE_PAGE_HEIGHT - currentHeight - 35;
          if (totalProjH > newSpace && lines.length > 1) {
            let usedSpace = headerH;
            let page1Lines = [];
            let page2Lines = [];

            for (let j = 0; j < lines.length; j++) {
              const lh = lineHeights[j];
              if (usedSpace + lh <= newSpace) {
                page1Lines.push(lines[j]);
                usedSpace += lh;
              } else {
                page2Lines.push(lines[j]);
              }
            }

            if (page1Lines.length > 0 && page2Lines.length > 0) {
              currentPage.project.push({
                ...proj,
                description: page1Lines.join('\n')
              });
              currentHeight += usedSpace + 35;

              pagesList.push(currentPage);
              currentPage = createEmptyPage(data.personal_info);
              currentHeight = 0;

              const part2Height = page2Lines.reduce((acc, l) => acc + Math.max(22, Math.ceil(l.length / 75) * 18), 0) + 12;
              currentPage.project.push({
                ...proj,
                isContinued: true,
                description: page2Lines.join('\n')
              });
              currentHeight += part2Height;
              continue;
            }
          }

          currentPage.project.push(proj);
          currentHeight += totalProjH + (currentPage.project.length === 1 ? 35 : 0);
        }
      }

      // 4. Education
      if (data.education && data.education.length > 0) {
        for (let i = 0; i < data.education.length; i++) {
          const h = eduHeights[i] || 75;
          const extraHeading = currentPage.education.length === 0 ? 35 : 0;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.education.push(data.education[i]);
          currentHeight += h + (currentPage.education.length === 1 ? 35 : 0);
        }
      }

      // 5. Skills
      if (data.skills && data.skills.length > 0) {
        if (currentHeight + skillsHeight > USABLE_PAGE_HEIGHT && currentHeight > 100) {
          pagesList.push(currentPage);
          currentPage = createEmptyPage(data.personal_info);
          currentHeight = 0;
        }
        currentPage.skills = data.skills;
        currentHeight += skillsHeight;
      }

      // 6. Achievements
      if (data.achievements && data.achievements.length > 0) {
        for (let i = 0; i < data.achievements.length; i++) {
          const h = achHeights[i] || 40;
          const extraHeading = currentPage.achievements.length === 0 ? 35 : 0;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.achievements.push(data.achievements[i]);
          currentHeight += h + (currentPage.achievements.length === 1 ? 35 : 0);
        }
      }

      // 7. Certificates
      if (data.certificates && data.certificates.length > 0) {
        for (let i = 0; i < data.certificates.length; i++) {
          const h = certHeights[i] || 40;
          const extraHeading = currentPage.certificates.length === 0 ? 35 : 0;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.certificates.push(data.certificates[i]);
          currentHeight += h + (currentPage.certificates.length === 1 ? 35 : 0);
        }
      }

      // 8. Languages
      if (data.languages && data.languages.length > 0) {
        if (currentHeight + langHeight > USABLE_PAGE_HEIGHT && currentHeight > 100) {
          pagesList.push(currentPage);
          currentPage = createEmptyPage(data.personal_info);
          currentHeight = 0;
        }
        currentPage.languages = data.languages;
        currentHeight += langHeight;
      }

      // 9. Hobbies
      if (data.hobbies && data.hobbies.length > 0) {
        if (currentHeight + hobbyHeight > USABLE_PAGE_HEIGHT && currentHeight > 100) {
          pagesList.push(currentPage);
          currentPage = createEmptyPage(data.personal_info);
          currentHeight = 0;
        }
        currentPage.hobbies = data.hobbies;
        currentHeight += hobbyHeight;
      }

      pagesList.push(currentPage);
      setPages(pagesList);
    };

    // Run after render to allow measuring
    const timer = setTimeout(partitionData, 50);
    return () => clearTimeout(timer);
  }, [data, template, accentColor]);

  return (
    <div className="w-full flex flex-col items-center bg-gray-100 py-4 px-2 sm:px-4">
      {/* Google Docs-style Status Bar */}
      <div className="no-print docs-status-bar w-full max-w-[820px] mb-4 px-4 py-2.5 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-between text-xs text-gray-600">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-gray-800">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Google Docs Layout (A4 Portrait • 210 × 297 mm)
          </span>
          <span className="text-gray-300">•</span>
          <span>Margins: 0.6 in all sides</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold border border-blue-100">
            {pages.length} {pages.length === 1 ? 'Page' : 'Pages'}
          </span>
        </div>
      </div>

      {/* Hidden measuring container to read DOM heights accurately */}
      <div
        ref={measureRef}
        style={{
          position: 'absolute',
          left: '-99999px',
          top: 0,
          width: '794px',
          padding: '0.6in',
          boxSizing: 'border-box',
          visibility: 'hidden',
          pointerEvents: 'none'
        }}
      >
        {renderTemplate(data, true, 1)}
      </div>

      {/* Google Docs Paginated Pages */}
      <div id="resume-preview-pages" className="w-full flex flex-col items-center">
        {pages.map((pageData, index) => (
          <React.Fragment key={index}>
            {index > 0 && (
              /* Google Docs Gap between sheets */
              <div className="docs-canvas-gap w-full max-w-[820px] py-4 flex items-center justify-center no-print select-none">
                <div className="w-full border-t border-gray-300 relative flex items-center justify-center">
                  <span className="absolute px-3 py-0.5 bg-gray-200 text-gray-600 text-[10px] font-semibold tracking-wider uppercase rounded-full border border-gray-300 shadow-xs">
                    Page {index + 1}
                  </span>
                </div>
              </div>
            )}

            <div className="relative w-full max-w-[820px] flex justify-center">
              {/* Side Page Number Indicator (outside the white canvas on the right side) */}
              <div
                className="no-print select-none hidden lg:flex items-center gap-1.5 px-3 py-1 bg-white/95 border border-gray-200 text-gray-600 rounded-full text-xs font-semibold shadow-xs"
                style={{
                  position: 'absolute',
                  left: 'calc(100% + 14px)',
                  top: '16px',
                  whiteSpace: 'nowrap'
                }}
              >
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Page {index + 1} of {pages.length}
              </div>

              {/* Individual A4 Sheet (100% clean canvas with no numbers on it) */}
              <div
                className={"google-docs-page w-full bg-white border border-gray-300 shadow-md rounded-sm relative " + classes}
                style={{
                  minHeight: '1123px',
                  padding: '0.6in',
                  boxSizing: 'border-box',
                  fontFamily: 'Arial, Helvetica, sans-serif',
                  color: '#111827'
                }}
              >
                {renderTemplate(pageData, index === 0, index + 1)}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Print Styles for Multi-Page PDF Download */}
      <style jsx global>{`
        @page {
          size: A4 portrait;
          margin: 0;
        }

        @media print {
          html, body {
            width: 210mm !important;
            height: auto !important;
            overflow: visible !important;
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          body * {
            visibility: hidden;
          }

          #resume-preview-pages,
          #resume-preview-pages * {
            visibility: visible !important;
          }

          #resume-preview-pages {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 210mm !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .google-docs-page {
            width: 210mm !important;
            height: 297mm !important;
            min-height: 297mm !important;
            max-height: 297mm !important;
            margin: 0 !important;
            padding: 0.6in !important;
            box-sizing: border-box !important;
            box-shadow: none !important;
            border: none !important;
            page-break-after: always !important;
            break-after: page !important;
            overflow: hidden !important;
          }

          .google-docs-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }

          .docs-canvas-gap,
          .no-print,
          .docs-status-bar {
            display: none !important;
            visibility: hidden !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ResumePreview;
