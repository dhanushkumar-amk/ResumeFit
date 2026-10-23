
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
                <header className="mb-10">
                <h1 className="text-4xl font-thin mb-4 tracking-wide">
                    {data.personal_info?.full_name || "Your Name"}
                </h1>

                <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                    {data.personal_info?.email && <span>{data.personal_info.email}</span>}
                    {data.personal_info?.phone && <span>{data.personal_info.phone}</span>}
                    {data.personal_info?.location && <span>{data.personal_info.location}</span>}
                    {data.personal_info?.linkedin && (
                        <span className="break-all">{data.personal_info.linkedin}</span>
                    )}
                    {data.personal_info?.website && (
                        <span className="break-all">{data.personal_info.website}</span>
                    )}
                </div>
            </header>
            ) : (
                data.personal_info?.full_name ? (
                    <div className="flex justify-between items-center border-b border-gray-300 pb-1 mb-5 text-xs text-gray-500 font-normal">
                        <span className="font-semibold text-gray-700 tracking-wide uppercase">{data.personal_info.full_name}</span>
                        <span>Resume • Page {pageNumber}</span>
                    </div>
                ) : null
            )}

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
                            <div key={index}>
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
                <section className="mb-10">
                    <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
                        Projects
                    </h2>

                    <div className="space-y-4">
                        {data.project.map((proj, index) => (
                            <div key={index} className="flex flex-col gap-2 justify-between items-baseline">
                                <h3 className="text-lg font-medium ">{proj.name}</h3>
                                <p className="text-gray-600">{proj.description}</p>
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
                            <div key={index} className="flex justify-between items-baseline">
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
                <section className="mt-6">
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
                <section className="mt-6">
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