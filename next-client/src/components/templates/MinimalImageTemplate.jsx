import FormattedText from "../FormattedText";
import { Mail, Phone, MapPin, Linkedin, Globe, Github, ExternalLink } from "lucide-react";

const MinimalImageTemplate = ({ data, accentColor = "#000000", isFirstPage = true, pageNumber = 1 }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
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
            <div className="grid grid-cols-3">
                <div className="col-span-1 py-8">
                    {/* Image */}
                    {data.personal_info?.image && typeof data.personal_info.image === 'string' ? (
                        <div className="mb-6">
                            <img src={data.personal_info.image} alt="Profile" className="w-32 h-32 object-cover rounded-full mx-auto" />
                        </div>
                    ) : (
                        data.personal_info?.image && typeof data.personal_info.image === 'object' ? (
                            <div className="mb-6">
                                <img src={URL.createObjectURL(data.personal_info.image)} alt="Profile" className="w-32 h-32 object-cover rounded-full mx-auto" />
                            </div>
                        ) : null
                    )}
                </div>

                {/* Name + Title */}
                <div className="col-span-2 flex flex-col justify-center py-8 px-6 border-b border-gray-300">
                    <h1 
                        className="font-bold text-black tracking-wide uppercase"
                        style={{ fontSize: "20pt", lineHeight: "1.2" }}
                    >
                        {data.personal_info?.full_name || "Your Name"}
                    </h1>
                    <p 
                        className="uppercase text-black font-semibold mt-1"
                        style={{ fontSize: "11pt" }}
                    >
                        {data?.personal_info?.profession || "Profession"}
                    </p>
                </div>

                {/* Left Sidebar */}
                <aside className="col-span-1 border-r border-gray-300 p-6 pt-4">
                    {/* Contact */}
                    <section className="mb-3.5 resume-summary">
                        <h2 
                            className="font-bold tracking-wider text-black mb-3 uppercase"
                            style={{ fontSize: "12.5pt" }}
                        >
                            CONTACT
                        </h2>
                        <div className="space-y-2 text-black" style={{ fontSize: "10.5pt" }}>
                            {data.personal_info?.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone size={14} style={{ color: activeColor }} />
                                    <span>{data.personal_info.phone}</span>
                                </div>
                            )}
                            {data.personal_info?.email && (
                                <div className="flex items-center gap-2">
                                    <Mail size={14} style={{ color: activeColor }} />
                                    <span>{data.personal_info.email}</span>
                                </div>
                            )}
                            {data.personal_info?.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin size={14} style={{ color: activeColor }} />
                                    <span>{data.personal_info.location}</span>
                                </div>
                            )}
                            {data.personal_info?.linkedin && (
                                <a href={data.personal_info.linkedin.startsWith('http') ? data.personal_info.linkedin : `https://${data.personal_info.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline text-black">
                                    <Linkedin size={14} style={{ color: activeColor }} />
                                    <span className="break-all">{data.personal_info.linkedin_username || data.personal_info.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\/?/i, '')}</span>
                                </a>
                            )}
                            {data.personal_info?.website && (
                                <a href={data.personal_info.website.startsWith('http') ? data.personal_info.website : `https://${data.personal_info.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline text-black">
                                    <Globe size={14} style={{ color: activeColor }} />
                                    <span className="break-all">{data.personal_info.website_name || data.personal_info.website.replace(/^https?:\/\/(www\.)?/i, '')}</span>
                                </a>
                            )}
                            {data.personal_info?.github && (
                                <a href={data.personal_info.github.startsWith('http') ? data.personal_info.github : `https://${data.personal_info.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline text-black">
                                    <Github size={14} style={{ color: activeColor }} />
                                    <span className="break-all">{data.personal_info.github_username || data.personal_info.github.replace(/^https?:\/\/(www\.)?github\.com\/?/i, '')}</span>
                                </a>
                            )}
                        </div>
                    </section>

                    {/* Education */}
                    {data.education && data.education.length > 0 && (
                        <section className="mb-3.5 resume-experience">
                            <h2 
                                className="font-bold tracking-wider text-black mb-3 uppercase"
                                style={{ fontSize: "12.5pt" }}
                            >
                                EDUCATION
                            </h2>
                            <div className="space-y-3 text-black" style={{ fontSize: "10.5pt" }}>
                                {data.education.map((edu, index) => (
                                <div key={index} className="education-item">
                                        <p className="font-bold uppercase text-black">{edu.degree}</p>
                                        <p className="text-black">{edu.institution}</p>
                                        <p className="text-xs text-black">
                                            {formatDate(edu.graduation_date)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Skills */}
                    {data.skills && data.skills.length > 0 && (
                        <section className="skill-group">
                            <h2 
                                className="font-bold tracking-wider text-black mb-3 uppercase"
                                style={{ fontSize: "12.5pt" }}
                            >
                                SKILLS
                            </h2>
                            <div className="space-y-2 text-black" style={{ fontSize: "10pt" }}>
                                {data.skills.map((skillItem, index) => {
                                    if (typeof skillItem === 'object' && skillItem !== null) {
                                        const cat = skillItem.category || skillItem.name;
                                        const items = Array.isArray(skillItem.skills)
                                            ? skillItem.skills
                                            : (Array.isArray(skillItem.items) ? skillItem.items : []);
                                        if (!cat && items.length === 0) return null;
                                        return (
                                            <div key={index}>
                                                {cat && <p className="font-semibold text-black text-xs uppercase tracking-wider mb-0.5">• {cat}</p>}
                                                <p className="text-gray-700 text-xs pl-2">{items.join(', ')}</p>
                                            </div>
                                        );
                                    }
                                    return <p key={index} className="text-xs text-gray-800 font-medium">• {skillItem}</p>;
                                })}
                            </div>
                        </section>
                    )}
                </aside>

                {/* Right Content */}
                <main className="col-span-2 p-6 pt-4">
                    {/* Summary */}
                    {data.professional_summary && (
                        <section className="mb-3.5">
                            <h2 
                                className="font-bold tracking-wider text-black mb-2 uppercase"
                                style={{ fontSize: "12.5pt" }}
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
                        <section className="mb-3.5">
                            <h2 
                                className="font-bold tracking-wider text-black mb-3 uppercase"
                                style={{ fontSize: "12.5pt" }}
                            >
                                WORK EXPERIENCE
                            </h2>
                            <div className="space-y-4">
                                {data.experience.map((exp, index) => (
                            <div key={index} className="experience-item">
                                        <div className="flex justify-between items-baseline">
                                            <h3 className="font-bold text-black" style={{ fontSize: "11.5pt" }}>{exp.position}</h3>
                                            <span className="text-black text-xs font-normal">
                                                {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                            </span>
                                        </div>
                                        <p className="font-semibold text-black" style={{ fontSize: "11pt" }}>{exp.company}</p>
                                        {exp.description && (
                                            <div 
                                                className="text-black leading-relaxed whitespace-pre-line mt-1"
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
                <section className="mb-3.5">
                    {!data.project[0]?.isContinued && (
                        <h2 
                                className="font-bold tracking-wider text-black mb-3 uppercase"
                                style={{ fontSize: "12.5pt" }}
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

                    {/* Key Achievements */}
                    {data.achievements && data.achievements.length > 0 && (
                        <section className="mb-3.5">
                            <h2 
                                className="font-bold tracking-wider text-black mb-2 uppercase"
                                style={{ fontSize: "12.5pt" }}
                            >
                                KEY ACHIEVEMENTS
                            </h2>
                            <div className="space-y-1.5 text-black" style={{ fontSize: "10pt" }}>
                                {data.achievements.map((item, index) => {
                                    const title = typeof item === 'string' ? item : (item?.title || item?.text || '');
                                    const link = typeof item === 'object' ? item?.link : '';
                                    const linkText = (typeof item === 'object' && item?.link_text) ? item.link_text : (link ? 'Credential' : '');
                                    if (!title && !link) return null;
                                    return (
                                        <div key={index} className="flex items-start gap-2">
                                            <span className="shrink-0">•</span>
                                            <div className="flex-1 leading-relaxed">
                                                <FormattedText text={title} />
                                                {link && (
                                                    <a
                                                        href={link.startsWith('http') ? link : `https://${link}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="ml-2 inline-flex items-center gap-0.5 text-blue-600 hover:underline font-medium"
                                                        style={{ fontSize: "9pt" }}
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
                        <section className="mb-3.5">
                            <h2 
                                className="font-bold tracking-wider text-black mb-2 uppercase"
                                style={{ fontSize: "12.5pt" }}
                            >
                                CERTIFICATIONS
                            </h2>
                            <div className="space-y-1.5 text-black" style={{ fontSize: "10pt" }}>
                                {data.certificates.map((item, index) => {
                                    const name = typeof item === 'string' ? item : (item?.name || item?.title || '');
                                    const link = typeof item === 'object' ? item?.link : '';
                                    if (!name) return null;
                                    return (
                                        <div key={index} className="flex items-start gap-2">
                                            <span className="shrink-0">•</span>
                                            <div className="flex-1 leading-relaxed">
                                                <span className="font-medium">{name}</span>
                                                {link && (
                                                    <a
                                                        href={link.startsWith('http') ? link : `https://${link}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="ml-2 inline-flex items-center gap-0.5 text-blue-600 hover:underline font-medium"
                                                        style={{ fontSize: "9pt" }}
                                                    >
                                                        [Credential]
                                                        <ExternalLink className="size-2.5 inline" />
                                                    </a>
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
                        <section className="mb-3.5 resume-languages" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                            <h2 
                                className="font-bold tracking-wider text-black mb-2 uppercase"
                                style={{ fontSize: "12.5pt" }}
                            >
                                LANGUAGES
                            </h2>
                            <div className="flex flex-wrap gap-x-6 gap-y-1 text-black" style={{ fontSize: "10pt" }}>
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
                        <section className="mb-3.5 resume-hobbies" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                            <h2 
                                className="font-bold tracking-wider text-black mb-2 uppercase"
                                style={{ fontSize: "12.5pt" }}
                            >
                                HOBBIES & INTERESTS
                            </h2>
                            <div className="flex flex-wrap gap-x-6 gap-y-1 text-black" style={{ fontSize: "10pt" }}>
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
                </main>
            </div>
        </div>
    );
};

export default MinimalImageTemplate;
