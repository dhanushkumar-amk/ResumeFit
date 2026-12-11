function escapeLatex(text) {
  if (!text) return '';
  return String(text)
    .replace(/<[^>]*>/g, '') // strip any HTML tags from rich text
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([&%$#_{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

export function generateResumeLatex(resumeData) {
  const info = resumeData?.personal_info || {};
  const name = escapeLatex(info.full_name || 'Your Name');
  const profession = escapeLatex(info.profession || '');
  const contactParts = [
    info.email ? `\\href{mailto:${info.email}}{${escapeLatex(info.email)}}` : '',
    info.phone ? escapeLatex(info.phone) : '',
    info.location ? escapeLatex(info.location) : '',
    info.linkedin ? `\\href{${info.linkedin}}{LinkedIn}` : '',
    info.github ? `\\href{${info.github}}{GitHub}` : '',
    info.website ? `\\href{${info.website}}{Portfolio}` : '',
  ].filter(Boolean);

  const lines = [
    '\\documentclass[letterpaper,10.5pt]{article}',
    '\\usepackage[left=0.6in,top=0.5in,right=0.6in,bottom=0.5in]{geometry}',
    '\\usepackage{enumitem}',
    '\\usepackage[hidelinks]{hyperref}',
    '\\usepackage{titlesec}',
    '\\pagestyle{empty}',
    '\\titleformat{\\section}{\\large\\bfseries\\uppercase}{}{0em}{}[\\titlerule]',
    '\\titlespacing*{\\section}{0pt}{10pt}{6pt}',
    '',
    '\\begin{document}',
    '',
    '\\begin{center}',
    `  {\\LARGE \\textbf{${name}}} \\\\[4pt]`,
    profession ? `  {\\normalsize ${profession}} \\\\[4pt]` : '',
    contactParts.length ? `  \\small ${contactParts.join(' $\\cdot$ ')}` : '',
    '\\end{center}',
    '',
  ];

  if (resumeData?.professional_summary) {
    lines.push('\\section*{Professional Summary}');
    lines.push(escapeLatex(resumeData.professional_summary));
    lines.push('');
  }

  if (Array.isArray(resumeData?.skills) && resumeData.skills.length > 0) {
    lines.push('\\section*{Skills}');
    lines.push('\\begin{itemize}[leftmargin=*,nosep]');
    resumeData.skills.forEach((item) => {
      if (typeof item === 'string') {
        lines.push(`  \\item ${escapeLatex(item)}`);
      } else if (item && item.category) {
        const list = Array.isArray(item.skills) ? item.skills.map(escapeLatex).join(', ') : '';
        lines.push(`  \\item \\textbf{${escapeLatex(item.category)}:} ${list}`);
      }
    });
    lines.push('\\end{itemize}');
    lines.push('');
  }

  if (Array.isArray(resumeData?.experience) && resumeData.experience.length > 0) {
    lines.push('\\section*{Experience}');
    resumeData.experience.forEach((exp) => {
      const dates = `${escapeLatex(exp.start_date || '')} -- ${exp.is_current ? 'Present' : escapeLatex(exp.end_date || '')}`;
      lines.push(`\\noindent\\textbf{${escapeLatex(exp.position || '')}} \\hfill ${dates} \\\\`);
      lines.push(`\\textit{${escapeLatex(exp.company || '')}}`);
      if (exp.description) {
        const bullets = exp.description.split('\n').map((b) => b.trim()).filter(Boolean);
        if (bullets.length > 0) {
          lines.push('\\begin{itemize}[leftmargin=*,nosep]');
          bullets.forEach((b) => lines.push(`  \\item ${escapeLatex(b.replace(/^[•\-*]\s*/, ''))}`));
          lines.push('\\end{itemize}');
        }
      }
      lines.push('\\vspace{4pt}');
    });
    lines.push('');
  }

  if (Array.isArray(resumeData?.project) && resumeData.project.length > 0) {
    lines.push('\\section*{Projects}');
    resumeData.project.forEach((proj) => {
      const typePart = proj.type ? ` \\textit{(${escapeLatex(proj.type)})}` : '';
      lines.push(`\\noindent\\textbf{${escapeLatex(proj.name || '')}}${typePart} \\hfill ${escapeLatex(proj.date || '')}`);
      if (proj.description) {
        const bullets = proj.description.split('\n').map((b) => b.trim()).filter(Boolean);
        if (bullets.length > 0) {
          lines.push('\\begin{itemize}[leftmargin=*,nosep]');
          bullets.forEach((b) => lines.push(`  \\item ${escapeLatex(b.replace(/^[•\-*]\s*/, ''))}`));
          lines.push('\\end{itemize}');
        }
      }
      lines.push('\\vspace{4pt}');
    });
    lines.push('');
  }

  if (Array.isArray(resumeData?.education) && resumeData.education.length > 0) {
    lines.push('\\section*{Education}');
    resumeData.education.forEach((edu) => {
      const deg = [edu.degree, edu.field].filter(Boolean).map(escapeLatex).join(' in ');
      lines.push(`\\noindent\\textbf{${escapeLatex(edu.institution || '')}} \\hfill ${escapeLatex(edu.graduation_date || '')} \\\\`);
      lines.push(`${deg}${edu.gpa ? ` (GPA: ${escapeLatex(edu.gpa)})` : ''}`);
      lines.push('\\vspace{4pt}');
    });
    lines.push('');
  }

  if (Array.isArray(resumeData?.achievements) && resumeData.achievements.length > 0) {
    lines.push('\\section*{Achievements}');
    lines.push('\\begin{itemize}[leftmargin=*,nosep]');
    resumeData.achievements.forEach((ach) => {
      const text = typeof ach === 'string' ? ach : ach?.title || ach?.description || '';
      if (text) lines.push(`  \\item ${escapeLatex(text)}`);
    });
    lines.push('\\end{itemize}');
    lines.push('');
  }

  if (Array.isArray(resumeData?.certificates) && resumeData.certificates.length > 0) {
    lines.push('\\section*{Certifications}');
    lines.push('\\begin{itemize}[leftmargin=*,nosep]');
    resumeData.certificates.forEach((cert) => {
      const text = typeof cert === 'string' ? cert : [cert?.name, cert?.issuer, cert?.date].filter(Boolean).join(' -- ');
      if (text) lines.push(`  \\item ${escapeLatex(text)}`);
    });
    lines.push('\\end{itemize}');
    lines.push('');
  }

  lines.push('\\end{document}');
  return lines.filter((l) => l !== undefined).join('\n');
}

export function downloadLatexFile(resumeData) {
  const tex = generateResumeLatex(resumeData);
  const blob = new Blob([tex], { type: 'application/x-tex;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (resumeData?.personal_info?.full_name || resumeData?.title || 'resume')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  a.href = url;
  a.download = `${safeName || 'resume'}.tex`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
