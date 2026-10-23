import { Mail, Phone, MapPin, Linkedin, Globe, ExternalLink, Github } from "lucide-react";

const ClassicTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-8 bg-white text-gray-800 leading-relaxed">
            {/* Header */}
            <header className="text-center mb-8 pb-6 border-b-2" style={{ borderColor: accentColor }}>
                <h1 className="text-3xl font-bold mb-2" style={{ color: accentColor }}>
                    {data.personal_info?.full_name || "Your Name"}
                </h1>

                <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                    {data.personal_info?.email && (
                        <div className="flex items-center gap-1">
                            <Mail className="size-4" />
                            <span>{data.personal_info.email}</span>
                        </div>
                    )}
                    {data.personal_info?.phone && (
                        <div className="flex items-center gap-1">
                            <Phone className="size-4" />
                            <span>{data.personal_info.phone}</span>
                        </div>
                    )}
                    {data.personal_info?.location && (
                        <div className="flex items-center gap-1">
                            <MapPin className="size-4" />
                            <span>{data.personal_info.location}</span>
                        </div>
                    )}
                    {data.personal_info?.linkedin && (
                        <div className="flex items-center gap-1">
                            <Linkedin className="size-4" />
                            <span className="break-all">{data.personal_info.linkedin}</span>
                        </div>
                    )}
                    {data.personal_info?.website && (
                        <div className="flex items-center gap-1">
                            <Globe className="size-4" />
                            <span className="break-all">{data.personal_info.website}</span>
                        </div>
                    )}
                </div>
            </header>

            {/* Professional Summary */}
            {data.professional_summary && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3" style={{ color: accentColor }}>
                        PROFESSIONAL SUMMARY
                    </h2>
                    <p className="text-gray-700 leading-relaxed">{data.professional_summary}</p>
                </section>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4" style={{ color: accentColor }}>
                        PROFESSIONAL EXPERIENCE
                    </h2>

                    <div className="space-y-4">
                        {data.experience.map((exp, index) => (
                            <div key={index} className="border-l-3 pl-4" style={{ borderColor: accentColor }}>
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                                        <p className="text-gray-700 font-medium">{exp.company}</p>
                                    </div>
                                    <div className="text-right text-sm text-gray-600">
                                        <p>{formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}</p>
                                    </div>
                                </div>
                                {exp.description && (
                                    <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                                        {exp.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {data.project && data.project.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4" style={{ color: accentColor }}>
                        PROJECTS
                    </h2>

                    <ul className="space-y-3 ">
                        {data.project.map((proj, index) => (
                            <div key={index} className="flex justify-between items-start border-l-3 border-gray-300 pl-6">
                                <div>
                                    <li className="font-semibold text-gray-800 ">{proj.name}</li>
                                    <p className="text-gray-600">{proj.description}</p>
                                </div>
                            </div>
                        ))}
                    </ul>
                </section>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4" style={{ color: accentColor }}>
                        EDUCATION
                    </h2>

                    <div className="space-y-3">
                        {data.education.map((edu, index) => (
                            <div key={index} className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        {edu.degree} {edu.field && `in ${edu.field}`}
                                    </h3>
                                    <p className="text-gray-700">{edu.institution}</p>
                                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                                </div>
                                <div className="text-sm text-gray-600">
                                    <p>{formatDate(edu.graduation_date)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4" style={{ color: accentColor }}>
                        CORE SKILLS
                    </h2>

                    <div className="flex flex-col gap-y-1">
                        {data.skills.map((skillItem, index) => {
                            if (typeof skillItem === 'object' && skillItem !== null) {
                                const cat = skillItem.category || skillItem.name;
                                const items = Array.isArray(skillItem.skills)
                                    ? skillItem.skills
                                    : (Array.isArray(skillItem.items) ? skillItem.items : []);
                                if (!cat && items.length === 0) return null;
                                return (
                                    <div key={index} className="text-gray-700">
                                        {cat ? <span className="font-bold">• {cat}: </span> : <span>• </span>}
                                        <span className="font-normal">{items.join(', ')}</span>
                                    </div>
                                );
                            }
                            return (
                                <div key={index} className="text-gray-700">
                                    • {skillItem}
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Achievements */}
            {data.achievements && data.achievements.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3" style={{ color: accentColor }}>
                        KEY ACHIEVEMENTS
                    </h2>

                    <div className="space-y-1.5 text-gray-700">
                        {data.achievements.map((item, index) => {
                            const text = typeof item === 'string' ? item : (item?.text || item?.title || '');
                            if (!text) return null;

                            // Parse inline markdown links [text](url)
                            const parts = [];
                            const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
                            let lastIndex = 0;
                            let match;
                            while ((match = regex.exec(text)) !== null) {
                                if (match.index > lastIndex) {
                                    parts.push(text.substring(lastIndex, match.index));
                                }
                                parts.push(
                                    <a key={match.index} href={match[2]} target="_blank" rel="noopener noreferrer" className="underline font-medium hover:text-blue-600">
                                        {match[1]}
                                    </a>
                                );
                                lastIndex = regex.lastIndex;
                            }
                            if (lastIndex < text.length) {
                                parts.push(text.substring(lastIndex));
                            }

                            return (
                                <div key={index} className="flex items-start gap-2">
                                    <span className="shrink-0">•</span>
                                    <div className="flex-1 leading-relaxed">
                                        {parts.length > 0 ? parts : text}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Certifications */}
            {data.certificates && data.certificates.length > 0 && (
                <section className="mb-5">
                    <h2 
                        className="font-bold mb-2 uppercase tracking-wide" 
                        style={{ fontSize: "12.5pt", color: activeColor }}
                    >
                        CERTIFICATIONS
                    </h2>

                    <div className="space-y-1.5 text-black" style={{ fontSize: "10.5pt" }}>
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
                                                className="ml-2 underline font-medium hover:text-blue-600"
                                                style={{ fontSize: "9.5pt" }}
                                            >
                                                [Credential]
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
                <section className="mb-5">
                    <h2 
                        className="font-bold mb-2 uppercase tracking-wide" 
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
                <section className="mb-5">
                    <h2 
                        className="font-bold mb-2 uppercase tracking-wide" 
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
}

export default ClassicTemplate;