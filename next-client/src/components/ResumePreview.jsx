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
      // Inside 0.5in top/bottom margins, available printable height is ~1010px.
      const USABLE_PAGE_HEIGHT = 1010;

      // Specialized 2-Column Sidebar Layout for minimal-image template
      // Moves Education and Skills to Page 1 left sidebar to eliminate unwanted white space!
      if (template === 'minimal-image') {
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

        const page1 = createEmptyPage(data.personal_info);
        const page2 = createEmptyPage(data.personal_info);

        // Move second page left-side content (Education + Skills) to Page 1 left sidebar
        page1.education = data.education || [];
        page1.skills = data.skills || [];

        // Put Languages & Hobbies on Page 2 left sidebar for a balanced layout
        page2.languages = data.languages || [];
        page2.hobbies = data.hobbies || [];

        // Right column flow:
        page1.professional_summary = data.professional_summary || '';
        page1.experience = data.experience || [];

        const projects = data.project || [];
        if (projects.length > 1) {
          page1.project = [projects[0]];
          page2.project = projects.slice(1);
        } else {
          page1.project = projects;
        }

        page2.achievements = data.achievements || [];
        page2.certificates = data.certificates || [];

        setPages([page1, page2]);
        return;
      }


      if (!measureRef.current) {
        setPages([data]);
        return;
      }

      const container = measureRef.current;
      const totalMeasuredHeight = container.offsetHeight || 0;

      if (totalMeasuredHeight <= USABLE_PAGE_HEIGHT) {
        setPages([data]);
        return;
      }

      const headerEl = container.querySelector('header');
      const headerHeight = headerEl ? (headerEl.offsetHeight + 14) : 120;

      const summaryEl = container.querySelector('.resume-summary');
      const summaryHeight = summaryEl ? summaryEl.offsetHeight : (data.professional_summary ? 65 : 0);

      const expItems = container.querySelectorAll('.experience-item');
      const expHeights = Array.from(expItems).map(el => el.offsetHeight || 95);

      const projItems = container.querySelectorAll('.project-item');
      const projHeights = Array.from(projItems).map(el => el.offsetHeight || 190);

      const eduItems = container.querySelectorAll('.education-item');
      const eduHeights = Array.from(eduItems).map(el => el.offsetHeight || 50);

      const skillsEl = container.querySelector('.skill-group');
      const skillsHeight = skillsEl ? skillsEl.offsetHeight : (data.skills?.length ? 65 : 0);

      const achItems = container.querySelectorAll('.achievement-item');
      const achHeights = Array.from(achItems).map(el => el.offsetHeight || 24);

      const certItems = container.querySelectorAll('.certificate-item');
      const certHeights = Array.from(certItems).map(el => el.offsetHeight || 22);

      const langEl = container.querySelector('.resume-languages');
      const langHeight = langEl ? langEl.offsetHeight : (data.languages?.length ? 35 : 0);

      const hobbyEl = container.querySelector('.resume-hobbies');
      const hobbyHeight = hobbyEl ? hobbyEl.offsetHeight : (data.hobbies?.length ? 35 : 0);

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
          const h = expHeights[i] || 95;
          const extraHeading = currentPage.experience.length === 0 ? 24 : 8;
          if (currentHeight + h + extraHeading > USABLE_PAGE_HEIGHT && currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }
          currentPage.experience.push(data.experience[i]);
          currentHeight += h + extraHeading;
        }
      }

      // 3. Projects
      if (data.project && data.project.length > 0) {
        for (let i = 0; i < data.project.length; i++) {
          const proj = data.project[i];
          const rawLines = proj.description ? proj.description.split('\n') : [];
          const lines = rawLines.filter(l => l.trim() !== '');

          const headerH = (proj.live_link || proj.code_link) ? 44 : 28;
          const lineHeights = lines.map(line => Math.max(18, Math.ceil(line.length / 80) * 15));
          const totalBulletsH = lineHeights.reduce((a, b) => a + b, 0);
          const measuredH = projHeights[i] || (headerH + totalBulletsH + 8);
          const totalProjH = Math.max(measuredH, headerH + totalBulletsH + 8);

          const extraHeading = currentPage.project.length === 0 ? 24 : 8;
          const spaceAvailable = USABLE_PAGE_HEIGHT - currentHeight - extraHeading;

          if (totalProjH <= spaceAvailable) {
            currentPage.project.push(proj);
            currentHeight += totalProjH + extraHeading;
            continue;
          }

          const minRequiredSpace = headerH + (lineHeights[0] || 18);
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

              const part2Height = page2Lines.reduce((acc, l) => acc + Math.max(18, Math.ceil(l.length / 80) * 15), 0) + 8;
              currentPage.project.push({
                ...proj,
                isContinued: true,
                description: page2Lines.join('\n')
              });
              currentHeight += part2Height;
              continue;
            }
          }

          if (currentHeight > 100) {
            pagesList.push(currentPage);
            currentPage = createEmptyPage(data.personal_info);
            currentHeight = 0;
          }

          currentPage.project.push(proj);
          currentHeight += totalProjH + 24;
        }
      }

      // 4. Education
      if (data.education && data.education.length > 0) {
        for (let i = 0; i < data.education.length; i++) {
          const h = eduHeights[i] || 50;
          const extraHeading = currentPage.education.length === 0 ? 24 : 6;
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
        const extraHeading = 24;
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
          const h = achHeights[i] || 24;
          const extraHeading = currentPage.achievements.length === 0 ? 24 : 6;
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
          const h = certHeights[i] || 22;
          const extraHeading = currentPage.certificates.length === 0 ? 24 : 6;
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

      // STRICT 2-PAGE CAP: Never spill onto Page 3
      if (pagesList.length > 2) {
        const p2 = pagesList[1];
        for (let k = 2; k < pagesList.length; k++) {
          const pOverflow = pagesList[k];
          p2.education = [...p2.education, ...pOverflow.education];
          p2.skills = p2.skills.length ? p2.skills : pOverflow.skills;
          p2.achievements = [...p2.achievements, ...pOverflow.achievements];
          p2.certificates = [...p2.certificates, ...pOverflow.certificates];
          p2.languages = p2.languages.length ? p2.languages : pOverflow.languages;
          p2.hobbies = p2.hobbies.length ? p2.hobbies : pOverflow.hobbies;
        }
        pagesList.length = 2;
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
          padding: '0.5in 0.6in',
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
                  padding: '0.5in 0.6in',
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

      {/* Print Styles for Multi-Page PDF Download with Working Clickable Links & Strict 2-Page Fit */}
      <style jsx global>{`
        @page {
          size: A4 portrait;
          margin: 0;
        }

        @media print {
          /* Full clean reset of document */
          html, body {
            width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* Hide ONLY non-preview website UI cleanly - never hide resume header */
          header.sticky,
          header:not(.resume-header),
          nav,
          footer:not(.resume-footer),
          aside,
          .no-print,
          .print\\:hidden,
          .docs-status-bar,
          .docs-canvas-gap,
          [role="status"] {
            display: none !important;
          }

          /* Ensure resume header is explicitly visible in print */
          .resume-header,
          header.resume-header {
            display: block !important;
            visibility: visible !important;
          }

          /* Normal document flow so Chromium SkPDF generates accurate clickable link annotations across all pages */
          #resume-preview-pages {
            display: block !important;
            position: static !important;
            width: 210mm !important;
            margin: 0 auto !important;
            padding: 0 !important;
          }

          #resume-preview-pages > div {
            display: block !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
          }

          /* Exact A4 sheets in print - overflow hidden ensures 100% strictly NO extra page spill */
          .google-docs-page {
            width: 210mm !important;
            height: 297mm !important;
            min-height: 297mm !important;
            max-height: 297mm !important;
            margin: 0 auto !important;
            padding: 0.5in 0.6in !important;
            box-sizing: border-box !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            overflow: hidden !important;
            box-shadow: none !important;
            border: none !important;
            background: #ffffff !important;
          }

          .google-docs-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }

          /* Interactive anchor tags in print */
          a, a * {
            pointer-events: auto !important;
            cursor: pointer !important;
          }

          a {
            position: relative !important;
            z-index: 10 !important;
            text-decoration: underline !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ResumePreview;
