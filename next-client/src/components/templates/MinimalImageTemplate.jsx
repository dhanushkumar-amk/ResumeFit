import React from "react";
import FormattedText from "../FormattedText";
import { Mail, Phone, MapPin, Linkedin, Globe, Github, ExternalLink } from "lucide-react";

const MinimalImageTemplate = ({ data, accentColor = "#000000", isFirstPage = true, pageNumber = 1 }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const parts = dateStr.split("-");
        if (parts.length < 2) return dateStr;
        const [year, month] = parts;
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    const activeColor = accentColor || "#000000";

    const hasImage = Boolean(data.personal_info?.image && (
        (typeof data.personal_info.image === 'string' && data.personal_info.image.trim() !== '') ||
        (typeof data.personal_info.image === 'object')
    ));

    const imageUrl = hasImage
        ? (typeof data.personal_info.image === 'string'
            ? data.personal_info.image
            : URL.createObjectURL(data.personal_info.image))
        : null;

    return (
        <div 
            className="w-full bg-white text-black leading-normal"
            style={{ 
                fontFamily: "Arial, Helvetica, sans-serif",
                color: "#111827"
            }}
        >
            {/* Header: Only on Page 1 */}
            {isFirstPage && (
                <header className="resume-header mb-4 pb-3 border-b border-gray-200">
                    <div className="flex items-center gap-5">
                        {hasImage && imageUrl && (
                            <div className="shrink-0">
                                <img
                                    src={imageUrl}
                                    alt="Profile"
                                    className="w-24 h-24 object-cover rounded-full border border-gray-300 shadow-xs"
                                />
                            </div>
                        )}
                        <div className="flex-1 min-w-0">
                            <h1 
                                className="font-bold tracking-tight uppercase"
                                style={{ fontSize: "20pt", lineHeight: "1.15", color: activeColor }}
                            >
                                {data.personal_info?.full_name || "Your Name"}
                            </h1>
                            {data.personal_info?.profession && (
                                <p 
                                    className="uppercase font-semibold tracking-wider mt-1 text-gray-700"
                                    style={{ fontSize: "10.5pt" }}
                                >
                                    {data.personal_info.profession}
                                </p>
                            )}
                        </div>
                    </div>
                </header>
            )}

            {/* 2-Column Balanced Layout */}
            <div className="grid grid-cols-12 gap-5 w-full">
                {/* Left Sidebar Column (4 of 12) */}
                <aside className="col-span-4 border-r border-gray-200 pr-4 space-y-3.5">
                    {/* Contact: Page 1 Only */}
                    {isFirstPage && (
                        <section className="resume-contact">
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                CONTACT
                            </h2>
                            <div className="space-y-1.5 text-[8.5pt] text-gray-800">
                                {data.personal_info?.phone && (
                                    <div className="flex items-start gap-1.5">
                                        <Phone size={13} className="shrink-0 mt-0.5 text-gray-500" style={{ color: activeColor }} />
                                        <a href={`tel:${data.personal_info.phone.replace(/[^0-9+]/g, '')}`} className="hover:underline text-black break-all">
                                            {data.personal_info.phone}
                                        </a>
                                    </div>
                                )}
                                {data.personal_info?.email && (
                                    <div className="flex items-start gap-1.5">
                                        <Mail size={13} className="shrink-0 mt-0.5 text-gray-500" style={{ color: activeColor }} />
                                        <a href={`mailto:${data.personal_info.email}`} className="hover:underline text-black break-all leading-tight">
                                            {data.personal_info.email}
                                        </a>
                                    </div>
                                )}
                                {data.personal_info?.location && (
                                    <div className="flex items-start gap-1.5">
                                        <MapPin size={13} className="shrink-0 mt-0.5 text-gray-500" style={{ color: activeColor }} />
                                        <span className="break-all">{data.personal_info.location}</span>
                                    </div>
                                )}
                                {data.personal_info?.linkedin && (
                                    <div className="flex items-start gap-1.5">
                                        <Linkedin size={13} className="shrink-0 mt-0.5 text-gray-500" style={{ color: activeColor }} />
                                        <a 
                                            href={data.personal_info.linkedin.startsWith('http') ? data.personal_info.linkedin : `https://${data.personal_info.linkedin}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="hover:underline text-black break-all leading-tight"
                                        >
                                            {data.personal_info.linkedin_username || data.personal_info.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\/?/i, 'linkedin.com/in/')}
                                        </a>
                                    </div>
                                )}
                                {data.personal_info?.website && (
                                    <div className="flex items-start gap-1.5">
                                        <Globe size={13} className="shrink-0 mt-0.5 text-gray-500" style={{ color: activeColor }} />
                                        <a 
                                            href={data.personal_info.website.startsWith('http') ? data.personal_info.website : `https://${data.personal_info.website}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="hover:underline text-black break-all leading-tight"
                                        >
                                            {data.personal_info.website_name || data.personal_info.website.replace(/^https?:\/\/(www\.)?/i, '')}
                                        </a>
                                    </div>
                                )}
                                {data.personal_info?.github && (
                                    <div className="flex items-start gap-1.5">
                                        <Github size={13} className="shrink-0 mt-0.5 text-gray-500" style={{ color: activeColor }} />
                                        <a 
                                            href={data.personal_info.github.startsWith('http') ? data.personal_info.github : `https://${data.personal_info.github}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="hover:underline text-black break-all leading-tight"
                                        >
                                            {data.personal_info.github_username || data.personal_info.github.replace(/^https?:\/\/(www\.)?github\.com\/?/i, 'github.com/')}
                                        </a>
                                    </div>
                                )}
                            </div>
                        </section>
                    )}

                    {/* Education */}
                    {data.education && data.education.length > 0 && (
                        <section className="resume-education">
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                EDUCATION
                            </h2>
                            <div className="space-y-2 text-black text-[9pt]">
                                {data.education.map((edu, index) => (
                                    <div key={index} className="education-item">
                                        <p className="font-bold text-black uppercase leading-snug">{edu.degree}</p>
                                        <p className="text-gray-800 text-[8.5pt]">{edu.institution}</p>
                                        <div className="flex justify-between items-center text-[8pt] text-gray-500 mt-0.5">
                                            <span>{formatDate(edu.graduation_date)}</span>
                                            {edu.gpa && <span>GPA: {edu.gpa}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Skills */}
                    {data.skills && data.skills.length > 0 && (
                        <section className="skill-group">
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                CORE SKILLS
                            </h2>
                            <div className="space-y-2 text-black text-[8.5pt]">
                                {data.skills.map((skillItem, index) => {
                                    if (typeof skillItem === 'object' && skillItem !== null) {
                                        const cat = skillItem.category || skillItem.name;
                                        const items = Array.isArray(skillItem.skills)
                                            ? skillItem.skills
                                            : (Array.isArray(skillItem.items) ? skillItem.items : []);
                                        if (!cat && items.length === 0) return null;
                                        return (
                                            <div key={index} className="mb-1">
                                                {cat && <p className="font-bold text-black uppercase tracking-wider text-[8pt] mb-0.5">• {cat}</p>}
                                                <p className="text-gray-700 leading-relaxed pl-1.5">{items.join(', ')}</p>
                                            </div>
                                        );
                                    }
                                    return <p key={index} className="text-gray-800 font-medium">• {skillItem}</p>;
                                })}
                            </div>
                        </section>
                    )}

                    {/* Languages in Sidebar */}
                    {data.languages && data.languages.length > 0 && (
                        <section className="resume-languages" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                LANGUAGES
                            </h2>
                            <div className="flex flex-wrap gap-1 text-black">
                                {data.languages.map((item, index) => {
                                    const lang = typeof item === 'string' ? item : (item?.name || item?.language || '');
                                    if (!lang) return null;
                                    return (
                                        <span key={index} className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-[8pt] font-medium">
                                            {lang}
                                        </span>
                                    );
                                })}
                            </div>
                        </section>
                    )}

                    {/* Hobbies in Sidebar */}
                    {data.hobbies && data.hobbies.length > 0 && (
                        <section className="resume-hobbies" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                HOBBIES & INTERESTS
                            </h2>
                            <div className="flex flex-wrap gap-1 text-black">
                                {data.hobbies.map((item, index) => {
                                    const hobby = typeof item === 'string' ? item : (item?.name || item?.hobby || '');
                                    if (!hobby) return null;
                                    return (
                                        <span key={index} className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-[8pt] font-medium">
                                            {hobby}
                                        </span>
                                    );
                                })}
                            </div>
                        </section>
                    )}
                </aside>

                {/* Right Main Column (8 of 12) */}
                <main className="col-span-8 space-y-3">
                    {/* Professional Summary */}
                    {data.professional_summary && (
                        <section className="resume-summary">
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                PROFESSIONAL SUMMARY
                            </h2>
                            <div className="text-black leading-relaxed text-[9.5pt]">
                                <FormattedText text={data.professional_summary} />
                            </div>
                        </section>
                    )}

                    {/* Experience */}
                    {data.experience && data.experience.length > 0 && (
                        <section className="resume-experience">
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                WORK EXPERIENCE
                            </h2>
                            <div className="space-y-2.5">
                                {data.experience.map((exp, index) => (
                                    <div key={index} className="experience-item">
                                        <div className="flex justify-between items-baseline mb-0.5">
                                            <h3 className="font-bold text-black text-[10pt]">{exp.position}</h3>
                                            <span className="text-gray-600 text-[8pt] font-medium shrink-0">
                                                {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                            </span>
                                        </div>
                                        <p className="font-semibold text-gray-800 text-[9pt] mb-1">{exp.company}</p>
                                        {exp.description && (
                                            <div className="text-black leading-relaxed text-[8.5pt]">
                                                <FormattedText text={exp.description} />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {data.project && data.project.length > 0 && (
                        <section className="resume-projects">
                            {!data.project[0]?.isContinued && (
                                <h2 
                                    className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                    style={{ color: activeColor }}
                                >
                                    PROJECTS
                                </h2>
                            )}
                            <div className="space-y-2.5">
                                {data.project.map((proj, index) => (
                                    <div key={index} className="project-item">
                                        {!proj.isContinued && (
                                            <>
                                                <div className="flex justify-between items-baseline mb-0.5">
                                                    <div className="flex items-baseline gap-1.5 flex-wrap">
                                                        <h3 className="font-bold text-black text-[10pt]">{proj.name}</h3>
                                                        {proj.type && (
                                                            <span className="text-gray-700 text-[8pt] font-medium uppercase tracking-wider">
                                                                - {proj.type}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {proj.date && (
                                                        <span className="text-gray-600 text-[8pt] font-medium shrink-0">
                                                            {formatDate(proj.date)}
                                                        </span>
                                                    )}
                                                </div>
                                                {(proj.live_link || proj.code_link) && (
                                                    <div className="flex items-center gap-3 mb-1 text-[8pt]">
                                                        {proj.live_link && (
                                                            <a 
                                                                href={proj.live_link.startsWith('http') ? proj.live_link : `https://${proj.live_link}`} 
                                                                target="_blank" 
                                                                rel="noopener noreferrer" 
                                                                className="text-blue-600 hover:underline inline-flex items-center gap-1 font-medium"
                                                            >
                                                                <ExternalLink className="size-2.5" /> Live Demo
                                                            </a>
                                                        )}
                                                        {proj.code_link && (
                                                            <a 
                                                                href={proj.code_link.startsWith('http') ? proj.code_link : `https://${proj.code_link}`} 
                                                                target="_blank" 
                                                                rel="noopener noreferrer" 
                                                                className="text-gray-700 hover:underline inline-flex items-center gap-1 font-medium"
                                                            >
                                                                <Github className="size-2.5" /> Code
                                                            </a>
                                                        )}
                                                    </div>
                                                )}
                                            </>
                                        )}
                                        {proj.description && (
                                            <div className="text-black leading-relaxed text-[8.5pt]">
                                                <FormattedText text={proj.description} />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Key Achievements */}
                    {data.achievements && data.achievements.length > 0 && (
                        <section className="resume-achievements">
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                KEY ACHIEVEMENTS
                            </h2>
                            <div className="space-y-1.5 text-black text-[8.5pt]">
                                {data.achievements.map((item, index) => {
                                    const title = typeof item === 'string' ? item : (item?.title || item?.text || '');
                                    const link = typeof item === 'object' ? item?.link : '';
                                    const linkText = (typeof item === 'object' && item?.link_text) ? item.link_text : (link ? 'Credential' : '');
                                    if (!title && !link) return null;
                                    return (
                                        <div key={index} className="flex items-start gap-1.5 achievement-item">
                                            <span className="shrink-0">•</span>
                                            <div className="flex-1 leading-relaxed">
                                                <FormattedText text={title} />
                                                {link && (
                                                    <a
                                                        href={link.startsWith('http') ? link : `https://${link}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="ml-2 inline-flex items-center gap-0.5 text-blue-600 hover:underline font-medium text-[8pt]"
                                                    >
                                                        {linkText || "Credential"} <ExternalLink className="size-2.5 inline" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    )}

                    {/* Certifications */}
                    {data.certificates && data.certificates.length > 0 && (
                        <section className="resume-certificates">
                            <h2 
                                className="font-bold tracking-wider mb-1.5 uppercase text-xs border-b border-gray-200 pb-1"
                                style={{ color: activeColor }}
                            >
                                CERTIFICATIONS
                            </h2>
                            <div className="space-y-1 text-black text-[8.5pt]">
                                {data.certificates.map((item, index) => {
                                    const name = typeof item === 'string' ? item : (item?.name || item?.title || '');
                                    const link = typeof item === 'object' ? item?.link : '';
                                    if (!name) return null;
                                    const fullUrl = link ? (link.startsWith('http') ? link : `https://${link}`) : null;
                                    return (
                                        <div key={index} className="flex items-start gap-1.5 certificate-item">
                                            <span className="shrink-0">•</span>
                                            <div className="flex-1 leading-relaxed">
                                                {fullUrl ? (
                                                    <a
                                                        href={fullUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-black hover:text-blue-600 font-medium hover:underline inline-flex items-center gap-1.5 flex-wrap"
                                                    >
                                                        <span>{name}</span>
                                                        <span className="text-blue-600 font-normal text-[8pt] inline-flex items-center gap-0.5 hover:underline">
                                                            Credential <ExternalLink className="size-2.5 inline" />
                                                        </span>
                                                    </a>
                                                ) : (
                                                    <span className="font-medium">{name}</span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    )}
                </main>
            </div>
        </div>
    );
};

export default MinimalImageTemplate;
