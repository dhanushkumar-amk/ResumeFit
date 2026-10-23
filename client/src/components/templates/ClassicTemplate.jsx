import FormattedText from "../FormattedText";
import { Mail, Phone, MapPin, Linkedin, Globe, Github, ExternalLink } from "lucide-react";

const ClassicTemplate = ({ data, accentColor = "#000000", isFirstPage = true, pageNumber = 1 }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    const activeColor = accentColor || "#000000";

    return (
        <div
            className="w-full bg-white text-black"
            style={{
                fontFamily: "Arial, Helvetica, sans-serif",
                color: "#000000"
            }}
        >
            {/* Header */}
            {isFirstPage ? (
                <header className="resume-header text-center mb-3 pb-1">
                <h1
                    className="font-bold mb-2 tracking-tight"
                    style={{ fontSize: "20pt", lineHeight: "1.2", color: activeColor }}
                >
                    {data.personal_info?.full_name || "Your Name"}
                </h1>

                {data.personal_info?.profession && (
                    <p
                        className="font-medium text-black mb-2"
                        style={{ fontSize: "11pt" }}
                    >
                        {data.personal_info.profession}
                    </p>
                )}

                <div
                    className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-black"
                    style={{ fontSize: "10.5pt" }}
                >
                    {data.personal_info?.email && (
                        <div className="flex items-center gap-1">
                            <Mail className="size-3.5" />
                            <a href={`mailto:${data.personal_info.email}`} className="hover:underline">{data.personal_info.email}</a>
                        </div>
                    )}
                    {data.personal_info?.phone && (
                        <div className="flex items-center gap-1">
                            <Phone className="size-3.5" />
                            <a href={`tel:${data.personal_info.phone.replace(/[^0-9+]/g, '')}`} className="hover:underline">{data.personal_info.phone}</a>
                        </div>
                    )}
                    {data.personal_info?.location && (
                        <div className="flex items-center gap-1">
                            <MapPin className="size-3.5" />
                            <span>{data.personal_info.location}</span>
                        </div>
                    )}
                    {data.personal_info?.linkedin && (
                        <a
                            href={data.personal_info.linkedin.startsWith('http') ? data.personal_info.linkedin : `https://${data.personal_info.linkedin}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:underline text-black"
                        >
                            <Linkedin className="size-3.5" />
                            <span className="break-all">
                                {data.personal_info.linkedin_username || data.personal_info.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\/?/i, 'linkedin.com/in/')}
                            </span>
                        </a>
                    )}
                    {data.personal_info?.website && (
                        <a
                            href={data.personal_info.website.startsWith('http') ? data.personal_info.website : `https://${data.personal_info.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:underline text-black"
                        >
                            <Globe className="size-3.5" />
                            <span className="break-all">
                                {data.personal_info.website_name || data.personal_info.website.replace(/^https?:\/\/(www\.)?/i, '')}
                            </span>
                        </a>
                    )}
                    {data.personal_info?.github && (
                        <a
                            href={data.personal_info.github.startsWith('http') ? data.personal_info.github : `https://${data.personal_info.github}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:underline text-black"
                        >
                            <Github className="size-3.5" />
                            <span className="break-all">
                                {data.personal_info.github_username || data.personal_info.github.replace(/^https?:\/\/(www\.)?github\.com\/?/i, 'github.com/')}
                            </span>
                        </a>
                    )}
                </div>
            </header>
            ) : null}

            {/* Professional Summary */}
            {data.professional_summary && (
                <section className="mb-2 resume-summary">
                    <h2
                        className="font-bold mb-1.5 uppercase tracking-wide"
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        PROFESSIONAL SUMMARY
                    </h2>
                    <div
                        className="text-black leading-relaxed"
                        style={{ fontSize: "11pt" }}
                    >
                        <FormattedText text={data.professional_summary} />
                    </div>
                </section>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
                <section className="mb-2 resume-experience">
                    <h2
                        className="font-bold mb-3 uppercase tracking-wide"
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        PROFESSIONAL EXPERIENCE
                    </h2>

                    <div className="space-y-2.5">
                        {data.experience.map((exp, index) => (
                            <div key={index} className="experience-item">
                                <div className="flex justify-between items-baseline mb-1">
                                    <div>
                                        <h3 className="font-bold text-black" style={{ fontSize: "11.5pt" }}>{exp.position}</h3>
                                        <p className="font-semibold text-black" style={{ fontSize: "11pt" }}>{exp.company}</p>
                                    </div>
                                    <div className="text-right text-black font-normal" style={{ fontSize: "10pt" }}>
                                        <p>{formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}</p>
                                    </div>
                                </div>
                                {exp.description && (
                                    <div
                                        className="text-black leading-relaxed whitespace-pre-line"
                                        style={{ fontSize: "10.5pt" }}
                                    >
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
                <section className="mb-2">
                    {!data.project[0]?.isContinued && (
                        <h2 
                        className="font-bold mb-3 uppercase tracking-wide" 
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        PROJECTS
                    </h2>
                    )}

                    <div className="space-y-3">
                        {data.project.map((proj, index) => (
                            <div key={index} className="project-item">
                                {!proj.isContinued && (
                                    <>
                                        <div className="flex justify-between items-baseline mb-0.5">
                                            <div className="flex items-baseline gap-1.5 flex-wrap">
                                                <h3 className="font-bold text-black" style={{ fontSize: "11.5pt" }}>{proj.name}</h3>
                                                {proj.type && <span className="text-black text-xs font-medium uppercase tracking-wider">- {proj.type}</span>}
                                            </div>
                                            {proj.date && (
                                                <span className="text-black font-normal text-right shrink-0" style={{ fontSize: "10pt" }}>
                                                    {formatDate(proj.date)}
                                                </span>
                                            )}
                                        </div>
                                        {(proj.live_link || proj.code_link) && (
                                            <div className="flex items-center gap-3 mb-1 text-xs">
                                                {proj.live_link && (
                                                    <a href={proj.live_link.startsWith('http') ? proj.live_link : `https://${proj.live_link}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 font-medium">
                                                        <ExternalLink className="size-3" /> Live Demo
                                                    </a>
                                                )}
                                                {proj.code_link && (
                                                    <a href={proj.code_link.startsWith('http') ? proj.code_link : `https://${proj.code_link}`} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:underline flex items-center gap-1 font-medium">
                                                        <Github className="size-3" /> Code
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </>
                                )}
                                {proj.description && (
                                    <div 
                                        className="text-black leading-relaxed"
                                        style={{ fontSize: "10.5pt" }}
                                    >
                                        <FormattedText text={proj.description} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
                <section className="mb-2">
                    <h2
                        className="font-bold mb-3 uppercase tracking-wide"
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        EDUCATION
                    </h2>

                    <div className="space-y-1.5">
                        {data.education.map((edu, index) => (
                            <div key={index} className="flex justify-between items-baseline education-item">
                                <div>
                                    <h3 className="font-bold text-black" style={{ fontSize: "11.5pt" }}>
                                        {edu.degree} {edu.field && `in ${edu.field}`}
                                    </h3>
                                    <p className="text-black font-medium" style={{ fontSize: "10.5pt" }}>{edu.institution}</p>
                                    {edu.gpa && <p className="text-black text-xs mt-0.5">GPA: {edu.gpa}</p>}
                                </div>
                                <div className="text-right text-black font-normal" style={{ fontSize: "10pt" }}>
                                    <p>{formatDate(edu.graduation_date)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
                <section className="mb-2 skill-group">
                    <h2
                        className="font-bold mb-1.5 uppercase tracking-wide"
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        CORE SKILLS
                    </h2>

                    <div
                        className="flex flex-col gap-y-1 text-black"
                        style={{ fontSize: "10.5pt" }}
                    >
                        {data.skills.map((skillItem, index) => {
                            if (typeof skillItem === 'object' && skillItem !== null) {
                                const cat = skillItem.category || skillItem.name;
                                const items = Array.isArray(skillItem.skills)
                                    ? skillItem.skills
                                    : (Array.isArray(skillItem.items) ? skillItem.items : []);
                                if (!cat && items.length === 0) return null;
                                return (
                                    <div key={index} className="text-black">
                                        {cat ? <span className="font-bold">• {cat}: </span> : <span>• </span>}
                                        <span className="font-normal">{items.join(', ')}</span>
                                    </div>
                                );
                            }
                            return (
                                <div key={index} className="text-black font-medium">
                                    • {skillItem}
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Key Achievements */}
            {data.achievements && data.achievements.length > 0 && (
                <section className="mb-2">
                    <h2
                        className="font-bold mb-1.5 uppercase tracking-wide"
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        KEY ACHIEVEMENTS
                    </h2>

                    <div className="space-y-1 text-black" style={{ fontSize: "10.5pt" }}>
                        {data.achievements.map((item, index) => {
                            const title = typeof item === 'string' ? item : (item?.title || item?.text || '');
                            const link = typeof item === 'object' ? item?.link : '';
                            const linkText = (typeof item === 'object' && item?.link_text) ? item.link_text : (link ? 'Credential' : '');
                            if (!title && !link) return null;
                            return (
                                <div key={index} className="flex items-start gap-2 achievement-item">
                                    <span className="shrink-0">•</span>
                                    <div className="flex-1 leading-relaxed">
                                        <FormattedText text={title} />
                                        {link && (
                                            <a
                                                href={link.startsWith('http') ? link : `https://${link}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="ml-2 inline-flex items-center gap-0.5 text-blue-600 hover:underline font-medium"
                                                style={{ fontSize: "9.5pt" }}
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
                <section className="mb-2">
                    <h2
                        className="font-bold mb-1.5 uppercase tracking-wide"
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        CERTIFICATIONS
                    </h2>

                    <div className="space-y-1 text-black" style={{ fontSize: "10.5pt" }}>
                        {data.certificates.map((item, index) => {
                            const name = typeof item === 'string' ? item : (item?.name || item?.title || '');
                            const link = typeof item === 'object' ? item?.link : '';
                            if (!name) return null;
                            const fullUrl = link ? (link.startsWith('http') ? link : `https://${link}`) : null;
                            return (
                                <div key={index} className="flex items-start gap-2 certificate-item" style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}>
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
                                                <span className="text-blue-600 font-normal text-xs inline-flex items-center gap-0.5 hover:underline">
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

            {/* Languages */}
            {data.languages && data.languages.length > 0 && (
                <section className="mb-2 resume-languages" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                    <h2
                        className="font-bold mb-1.5 uppercase tracking-wide"
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        LANGUAGES
                    </h2>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-black" style={{ fontSize: "10.5pt" }}>
                        {data.languages.map((item, index) => {
                            const lang = typeof item === 'string' ? item : (item?.name || item?.language || '');
                            if (!lang) return null;
                            return (
                                <div key={index} className="flex items-center gap-1.5">
                                    <span>•</span>
                                    <span>{lang}</span>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Hobbies & Interests */}
            {data.hobbies && data.hobbies.length > 0 && (
                <section className="mb-2 resume-hobbies" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                    <h2
                        className="font-bold mb-1.5 uppercase tracking-wide"
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        HOBBIES & INTERESTS
                    </h2>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-black" style={{ fontSize: "10.5pt" }}>
                        {data.hobbies.map((item, index) => {
                            const hobby = typeof item === 'string' ? item : (item?.name || item?.hobby || '');
                            if (!hobby) return null;
                            return (
                                <div key={index} className="flex items-center gap-1.5">
                                    <span>•</span>
                                    <span>{hobby}</span>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ClassicTemplate;
