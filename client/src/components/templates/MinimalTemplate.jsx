
const MinimalTemplate = ({ data, accentColor = "#000000", isFirstPage = true, pageNumber = 1 }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-8 bg-white text-gray-900 font-light">
            {/* Header */}
            {isFirstPage ? (
                <header className="resume-header mb-10">
                <h1 className="text-4xl font-thin mb-4 tracking-wide">
                    {data.personal_info?.full_name || "Your Name"}
                </h1>

                <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                    {data.personal_info?.email && (
                        <a href={`mailto:${data.personal_info.email}`} className="hover:underline text-black">
                            {data.personal_info.email}
                        </a>
                    )}
                    {data.personal_info?.phone && (
                        <a href={`tel:${data.personal_info.phone.replace(/[^0-9+]/g, '')}`} className="hover:underline text-black">
                            {data.personal_info.phone}
                        </a>
                    )}
                    {data.personal_info?.location && <span>{data.personal_info.location}</span>}
                    {data.personal_info?.linkedin && (
                        <span className="break-all">{data.personal_info.linkedin}</span>
                    )}
                    {data.personal_info?.website && (
                        <span className="break-all">{data.personal_info.website}</span>
                    )}
                </div>
            </header>
            ) : null}

            {/* Professional Summary */}
            {data.professional_summary && (
                <section className="mb-10">
                    <p className=" text-gray-700">
                        {data.professional_summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
                        Experience
                    </h2>

                    <div className="space-y-6">
                        {data.experience.map((exp, index) => (
                            <div key={index} className="experience-item">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="text-lg font-medium">{exp.position}</h3>
                                    <span className="text-sm text-gray-500">
                                        {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                    </span>
                                </div>
                                <p className="text-gray-600 mb-2">{exp.company}</p>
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
                <section className="mb-2">
                    {!data.project[0]?.isContinued && (
                        <h2 
                        className="font-bold mb-3 uppercase tracking-wide text-black"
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

            {/* Education */}
            {data.education && data.education.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
                        Education
                    </h2>

                    <div className="space-y-4">
                        {data.education.map((edu, index) => (
                                <div key={index} className="flex justify-between items-baseline education-item">
                                <div>
                                    <h3 className="font-medium">
                                        {edu.degree} {edu.field && `in ${edu.field}`}
                                    </h3>
                                    <p className="text-gray-600">{edu.institution}</p>
                                    {edu.gpa && <p className="text-sm text-gray-500">GPA: {edu.gpa}</p>}
                                </div>
                                <span className="text-sm text-gray-500">
                                    {formatDate(edu.graduation_date)}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
                <section>
                    <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
                        Skills
                    </h2>

                    <div className="flex flex-col gap-y-1 text-gray-700">
                        {data.skills.map((skillItem, index) => {
                            if (typeof skillItem === 'object' && skillItem !== null) {
                                const cat = skillItem.category || skillItem.name;
                                const items = Array.isArray(skillItem.skills)
                                    ? skillItem.skills
                                    : (Array.isArray(skillItem.items) ? skillItem.items : []);
                                if (!cat && items.length === 0) return null;
                                return (
                                    <div key={index}>
                                        {cat && <span className="font-bold">• {cat}: </span>}
                                        <span>{items.join(', ')}</span>
                                    </div>
                                );
                            }
                            return <span key={index}>• {skillItem}</span>;
                        })}
                    </div>
                </section>
            )}

            {/* Key Achievements */}
            {data.achievements && data.achievements.length > 0 && (
                <section className="mt-6">
                    <h2 className="text-sm uppercase tracking-widest mb-4 font-medium" style={{ color: accentColor }}>
                        Key Achievements
                    </h2>

                    <div className="space-y-1.5 text-gray-700">
                        {data.achievements.map((item, index) => {
                            const text = typeof item === 'string' ? item : (item?.title || item?.text || '');
                            if (!text) return null;

                            const parts = [];
                            const regex = /\[(.*?)\]\((.*?)\)/g;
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
                <section className="mt-6">
                    <h2 className="text-sm uppercase tracking-widest mb-4 font-medium" style={{ color: accentColor }}>
                        Certifications
                    </h2>

                    <div className="space-y-1.5 text-gray-700">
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
                <section className="mt-6" resume-languages" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                    <h2 className="text-sm uppercase tracking-widest mb-4 font-medium" style={{ color: accentColor }}>
                        Languages
                    </h2>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-gray-700">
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
                <section className="mt-6" resume-hobbies" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                    <h2 className="text-sm uppercase tracking-widest mb-4 font-medium" style={{ color: accentColor }}>
                        Hobbies & Interests
                    </h2>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-gray-700">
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

export default MinimalTemplate;