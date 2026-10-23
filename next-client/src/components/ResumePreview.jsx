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
      // Usable height inside 0.6in margins is ~990px.
      const USABLE_PAGE_HEIGHT = 990;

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

      // Measure sections directly from DOM
      const headerEl = container.querySelector('header');
      const headerHeight = headerEl ? (headerEl.offsetHeight + 16) : 130;

      const summaryEl = container.querySelector('.resume-summary');
      const summaryHeight = summaryEl ? summaryEl.offsetHeight : (data.professional_summary ? 75 : 0);

      // Measure experience items
      const expItems = container.querySelectorAll('.experience-item');
      const expHeights = Array.from(expItems).map(el => el.offsetHeight || 105);

      // Measure project items
      const projItems = container.querySelectorAll('.project-item');
      const projHeights = Array.from(projItems).map(el => el.offsetHeight || 220);

      // Measure education items
      const eduItems = container.querySelectorAll('.education-item');
      const eduHeights = Array.from(eduItems).map(el => el.offsetHeight || 60);

      // Measure skills section
      const skillsEl = container.querySelector('.skill-group');
      const skillsHeight = skillsEl ? skillsEl.offsetHeight : (data.skills?.length ? 70 : 0);

      // Measure achievements items
      const achItems = container.querySelectorAll('.achievement-item');
      const achHeights = Array.from(achItems).map(el => el.offsetHeight || 28);

      // Measure certificates items
      const certItems = container.querySelectorAll('.certificate-item');
      const certHeights = Array.from(certItems).map(el => el.offsetHeight || 26);

      // Measure languages & hobbies
      const langEl = container.querySelector('.resume-languages');
      const langHeight = langEl ? langEl.offsetHeight : (data.languages?.length ? 40 : 0);

      const hobbyEl = container.querySelector('.resume-hobbies');
      const hobbyHeight = hobbyEl ? hobbyEl.offsetHeight : (data.hobbies?.length ? 40 : 0);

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
          const h = expHeights[i] || 105;
          const extraHeading = currentPage.experience.length === 0 ? 26 : 10;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.experience.push(data.experience[i]);
          currentHeight += h + extraHeading;
        }
      }

      // 3. Projects (with intelligent bullet point split across pages)
      if (data.project && data.project.length > 0) {
        for (let i = 0; i < data.project.length; i++) {
          const proj = data.project[i];
          const rawLines = proj.description ? proj.description.split('\n') : [];
          const lines = rawLines.filter(l => l.trim() !== '');

          const headerH = (proj.live_link || proj.code_link) ? 48 : 32;
          const lineHeights = lines.map(line => Math.max(20, Math.ceil(line.length / 80) * 16));
          const totalBulletsH = lineHeights.reduce((a, b) => a + b, 0);
          const measuredH = projHeights[i] || (headerH + totalBulletsH + 10);
          const totalProjH = Math.max(measuredH, headerH + totalBulletsH + 10);

          const extraHeading = currentPage.project.length === 0 ? 26 : 10;
          const spaceAvailable = USABLE_PAGE_HEIGHT - currentHeight - extraHeading;

          // Case 1: Entire project fits on current page
          if (totalProjH <= spaceAvailable) {
            currentPage.project.push(proj);
            currentHeight += totalProjH + extraHeading;
            continue;
          }

          // Case 2: Project doesn't fit entirely on current page.
          // Check if at least header + at least 1-2 bullet points can fit
          const minRequiredSpace = headerH + (lineHeights[0] || 20);

          if (spaceAvailable >= minRequiredSpace && lines.length > 1) {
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
              currentPage.project.push({
                ...proj,
                description: page1Lines.join('\n')
              });
              currentHeight += usedSpace + extraHeading;

              pagesList.push(currentPage);
              currentPage = createEmptyPage(data.personal_info);
              currentHeight = 0;

              const part2Height = page2Lines.reduce((acc, l) => acc + Math.max(20, Math.ceil(l.length / 80) * 16), 0) + 10;
              currentPage.project.push({
                ...proj,
                isContinued: true,
                description: page2Lines.join('\n')
              });
              currentHeight += part2Height;
              continue;
            }
          }

          // Case 3: Cannot fit header + minimum points on current page, move to next page
          if (currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }

          currentPage.project.push(proj);
          currentHeight += totalProjH + 26;
        }
      }

      // 4. Education
      if (data.education && data.education.length > 0) {
        for (let i = 0; i < data.education.length; i++) {
          const h = eduHeights[i] || 60;
          const extraHeading = currentPage.education.length === 0 ? 26 : 8;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.education.push(data.education[i]);
          currentHeight += h + extraHeading;
        }
      }

      // 5. Skills
      if (data.skills && data.skills.length > 0) {
        const extraHeading = 26;
        if (currentHeight + skillsHeight + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
          pagesList.push(currentPage);
          currentPage = createEmptyPage(data.personal_info);
          currentHeight = 0;
        }
        currentPage.skills = data.skills;
        currentHeight += skillsHeight + extraHeading;
      }

      // 6. Achievements
      if (data.achievements && data.achievements.length > 0) {
        for (let i = 0; i < data.achievements.length; i++) {
          const h = achHeights[i] || 28;
          const extraHeading = currentPage.achievements.length === 0 ? 26 : 6;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.achievements.push(data.achievements[i]);
          currentHeight += h + extraHeading;
        }
      }

      // 7. Certificates
      if (data.certificates && data.certificates.length > 0) {
        for (let i = 0; i < data.certificates.length; i++) {
          const h = certHeights[i] || 26;
          const extraHeading = currentPage.certificates.length === 0 ? 26 : 6;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.certificates.push(data.certificates[i]);
          currentHeight += h + extraHeading;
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

      // Smart Balance: If pagination created 3 pages but Page 2 + Page 3 easily fit on Page 2
      // (avoiding premature split that leaves a huge white gap on Page 2)
      if (pagesList.length === 3) {
        const p2 = pagesList[1];
        const p3 = pagesList[2];
        // If Page 3 has achievements or certificates and Page 2 has room, merge Page 3 into Page 2!
        p2.education = [...p2.education, ...p3.education];
        p2.skills = p2.skills.length ? p2.skills : p3.skills;
        p2.achievements = [...p2.achievements, ...p3.achievements];
        p2.certificates = [...p2.certificates, ...p3.certificates];
        p2.languages = p2.languages.length ? p2.languages : p3.languages;
        p2.hobbies = p2.hobbies.length ? p2.hobbies : p3.hobbies;
        // Keep strictly 2 pages!
        pagesList.pop();
      }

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

      {/* Print Styles for Multi-Page PDF Download - Exactly Identical to Preview */}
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
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* Hide ALL website UI (navbar, sidebar, dashboard links, buttons) */
          body * {
            visibility: hidden;
          }

          /* Show ONLY the resume preview canvas */
          #resume-preview-pages,
          #resume-preview-pages * {
            visibility: visible !important;
          }

          /* Position the resume pages at top-left of sheet */
          #resume-preview-pages {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 210mm !important;
            margin: 0 !important;
            padding: 0 !important;
            display: block !important;
          }

          #resume-preview-pages > div {
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
            display: block !important;
          }

          /* Each A4 Page matches preview 1-to-1 */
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
            background: #ffffff !important;
            overflow: visible !important;
          }

          .google-docs-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }

          /* Hide gap between sheets and side badges */
          .docs-canvas-gap,
          .no-print,
          .docs-status-bar {
            display: none !important;
            visibility: hidden !important;
          }

          a {
            color: inherit !important;
            cursor: pointer !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ResumePreview;
