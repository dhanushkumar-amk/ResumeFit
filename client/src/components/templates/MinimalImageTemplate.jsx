import { Mail, Phone, MapPin, ExternalLink, Github } from "lucide-react";

const MinimalImageTemplate = ({ data, accentColor = "#000000", isFirstPage = true, pageNumber = 1 }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
        });
    };

    return (
        <div className="max-w-5xl mx-auto bg-white text-zinc-800">
            <div className="grid grid-cols-3">

                <div className="col-span-1  py-10">
                    {/* Image */}
                    {data.personal_info?.image && typeof data.personal_info.image === 'string' ? (
                        <div className="mb-6">
                            <img src={data.personal_info.image} alt="Profile" className="w-32 h-32 object-cover rounded-full mx-auto" style={{ background: accentColor+'70' }} />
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
                <div className="col-span-2 flex flex-col justify-center py-10 px-8">
                    <h1 className="text-4xl font-bold text-zinc-700 tracking-widest">
                        {data.personal_info?.full_name || "Your Name"}
                    </h1>
                    <p className="uppercase text-zinc-600 font-medium text-sm tracking-widest">
                        {data?.personal_info?.profession || "Profession"}
                    </p>
                </div>

                {/* Left Sidebar */}
                <aside className="col-span-1 border-r border-zinc-400 p-6 pt-0">


                    {/* Contact */}
                    <section className="mb-8 resume-experience">
                        <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">
                            CONTACT
                        </h2>
                        <div className="space-y-2 text-sm">
                            {data.personal_info?.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone size={14} style={{ color: accentColor }} />
                                    <span>{data.personal_info.phone}</span>
                                </div>
                            )}
                            {data.personal_info?.email && (
                                <div className="flex items-center gap-2">
                                    <Mail size={14} style={{ color: accentColor }} />
                                    <span>{data.personal_info.email}</span>
                                </div>
                            )}
                            {data.personal_info?.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin size={14} style={{ color: accentColor }} />
                                    <span>{data.personal_info.location}</span>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Education */}
                    {data.education && data.education.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">
                                EDUCATION
                            </h2>
                            <div className="space-y-4 text-sm">
                                {data.education.map((edu, index) => (
                                <div key={index} className="education-item">
                                        <p className="font-semibold uppercase">{edu.degree}</p>
                                        <p className="text-zinc-600">{edu.institution}</p>
                                        <p className="text-xs text-zinc-500">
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
                            <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">
                                SKILLS
                            </h2>
                            <div className="space-y-2 text-sm text-zinc-700">
                                {data.skills.map((skillItem, index) => {
                                    if (typeof skillItem === 'object' && skillItem !== null) {
                                        const cat = skillItem.category || skillItem.name;
                                        const items = Array.isArray(skillItem.skills)
                                            ? skillItem.skills
                                            : (Array.isArray(skillItem.items) ? skillItem.items : []);
                                        if (!cat && items.length === 0) return null;
                                        return (
                                            <div key={index}>
                                                {cat && <p className="font-semibold text-zinc-900 text-xs uppercase mb-0.5">• {cat}</p>}
                                                <p className="text-zinc-600 text-xs pl-2">{items.join(', ')}</p>
                                            </div>
                                        );
                                    }
                                    return <p key={index} className="text-xs">• {skillItem}</p>;
                                })}
                            </div>
                        </section>
                    )}
                </aside>

                {/* Right Content */}
                <main className="col-span-2 p-8 pt-0">

                    {/* Summary */}
                    {data.professional_summary && (
                        <section className="mb-8">
                            <h2 className="text-sm font-semibold tracking-widest mb-3" style={{ color: accentColor }} >
                                SUMMARY
                            </h2>
                            <p className="text-zinc-700 leading-relaxed">
                                {data.professional_summary}
                            </p>
                        </section>
                    )}

                    {/* Experience */}
                    {data.experience && data.experience.length > 0 && (
                        <section>
                            <h2 className="text-sm font-semibold tracking-widest mb-4" style={{ color: accentColor }} >
                                EXPERIENCE
                            </h2>
                            <div className="space-y-6 mb-8">
                                {data.experience.map((exp, index) => (
                            <div key={index} className="experience-item">
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-semibold text-zinc-900">
                                                {exp.position}
                                            </h3>
                                            <span className="text-xs text-zinc-500">
                                                {formatDate(exp.start_date)} -{" "}
                                                {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                            </span>
                                        </div>
                                        <p className="text-sm mb-2" style={{ color: accentColor }} >
                                            {exp.company}
                                        </p>
                                        {exp.description && (
                                            <ul className="list-disc list-inside text-sm text-zinc-700 leading-relaxed space-y-1">
                                                {exp.description.split("\n").map((line, i) => (
                                                    <li key={i}>{line}</li>
                                                ))}
                                            </ul>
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
                        <section className="mt-6">
                            <h2 className="text-sm uppercase tracking-widest font-semibold" style={{ color: accentColor }}>
                                KEY ACHIEVEMENTS
                            </h2>
                            <div className="space-y-1.5 mt-3 text-zinc-700">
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
                                        <div key={index} className="flex items-start gap-2 text-sm">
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
                            <h2 className="text-sm uppercase tracking-widest font-semibold" style={{ color: accentColor }}>
                                CERTIFICATIONS
                            </h2>
                            <div className="space-y-1.5 mt-3 text-zinc-700">
                                {data.certificates.map((item, index) => {
                                    const name = typeof item === 'string' ? item : (item?.name || item?.title || '');
                                    const link = typeof item === 'object' ? item?.link : '';
                                    if (!name) return null;

                                    return (
                                        <div key={index} className="flex items-start gap-2 text-sm">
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
                        <section className="mt-6" resume-languages" style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                            <h2 className="text-sm uppercase tracking-widest font-semibold" style={{ color: accentColor }}>
                                LANGUAGES
                            </h2>
                            <div className="flex flex-wrap gap-x-6 gap-y-1 mt-3 text-zinc-700 text-sm">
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
                            <h2 className="text-sm uppercase tracking-widest font-semibold" style={{ color: accentColor }}>
                                HOBBIES & INTERESTS
                            </h2>
                            <div className="flex flex-wrap gap-x-6 gap-y-1 mt-3 text-zinc-700 text-sm">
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
}


export default MinimalImageTemplate;