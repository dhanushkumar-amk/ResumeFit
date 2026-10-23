import User from "../models/User.js";
import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";

// controller for enhancing a resume's professional summary
// POST: /api/ai/enhance-pro-sum
export const enhanceProfessionalSummary = async (req, res) => {
    try {
        const { userContent } = req.body;

        if (!userContent || !userContent.trim()) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || 'gemini-2.5-flash',
            messages: [
                {
                    role: "system",
                    content: "You are an expert resume writer and ATS specialist. Your task is to enhance the professional summary of a resume. The summary should be 1-2 impactful sentences highlighting key skills, experience, and career value. Make it compelling, professional, and ATS-optimized. Return ONLY the enhanced summary text with no surrounding quotes, markdown, or commentary."
                },
                {
                    role: "user",
                    content: userContent.trim(),
                },
            ],
        });

        let enhancedContent = response.choices[0]?.message?.content || "";
        enhancedContent = enhancedContent.trim().replace(/^["']|["']$/g, '');

        return res.status(200).json({ enhancedContent });
    } catch (error) {
        console.error('Enhance professional summary error:', error);
        return res.status(500).json({ message: error.message || 'AI service error' });
    }
};

// controller for enhancing a resume's job description
// POST: /api/ai/enhance-job-desc
export const enhanceJobDescription = async (req, res) => {
    try {
        const { userContent } = req.body;

        if (!userContent || !userContent.trim()) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || 'gemini-2.5-flash',
            messages: [
                {
                    role: "system",
                    content: "You are an expert resume writer and career coach. Your task is to enhance the job description of a resume bullet/experience. Provide 1-2 powerful, high-impact bullet points or sentences highlighting key achievements and responsibilities. Use strong action verbs and quantifiable results where applicable. Keep it ATS-optimized. Return ONLY the enhanced text with no options, bullet formatting symbols, or markdown commentary."
                },
                {
                    role: "user",
                    content: userContent.trim(),
                },
            ],
        });

        let enhancedContent = response.choices[0]?.message?.content || "";
        enhancedContent = enhancedContent.trim().replace(/^["']|["']$/g, '');

        return res.status(200).json({ enhancedContent });
    } catch (error) {
        console.error('Enhance job description error:', error);
        return res.status(500).json({ message: error.message || 'AI service error' });
    }
};

// controller for uploading a resume to the database
// POST: /api/ai/upload-resume
export const uploadResume = async (req, res) => {
    try {
        const { resumeText, title } = req.body;
        const userId = req.userId;

        if (!resumeText || !resumeText.trim()) {
            return res.status(400).json({ message: 'Missing required resume text' });
        }

        const systemPrompt = "You are an expert AI parser that extracts resume information into structured JSON. You must respond with valid JSON matching the exact schema requested.";

        const userPrompt = `Extract data from this resume text:
${resumeText}

Provide data strictly in the following JSON format with no additional text before or after:
{
  "professional_summary": "",
  "skills": ["Skill 1", "Skill 2"],
  "personal_info": {
    "image": "",
    "full_name": "",
    "profession": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "website": ""
  },
  "experience": [
    {
      "company": "",
      "position": "",
      "start_date": "",
      "end_date": "",
      "description": "",
      "is_current": false
    }
  ],
  "project": [
    {
      "name": "",
      "type": "",
      "description": ""
    }
  ],
  "education": [
    {
      "institution": "",
      "degree": "",
      "field": "",
      "graduation_date": "",
      "gpa": ""
    }
  ]
}`;

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || 'gemini-2.5-flash',
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            response_format: { type: 'json_object' }
        });

        const rawContent = response.choices[0]?.message?.content || "{}";
        let parsedData;

        try {
            let clean = rawContent.trim();
            if (clean.startsWith('```')) {
                clean = clean.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
            }
            parsedData = JSON.parse(clean);
        } catch (jsonErr) {
            const match = rawContent.match(/\{[\s\S]*\}/);
            if (match) {
                parsedData = JSON.parse(match[0]);
            } else {
                throw new Error('AI could not parse resume data as JSON. Please try again.');
            }
        }

        const newResume = await Resume.create({
            userId,
            title: title ? title.trim() : (parsedData?.personal_info?.full_name ? `${parsedData.personal_info.full_name}'s Resume` : 'Imported Resume'),
            template: 'classic',
            accent_color: '#1F2937',
            public: false,
            ...parsedData
        });

        return res.status(201).json({ message: 'Resume imported successfully', resumeId: newResume._id });
    } catch (error) {
        console.error('Upload resume error:', error);
        return res.status(500).json({ message: error.message || 'Failed to parse and upload resume' });
    }
};

// controller for suggesting categorized skills based on user's professional summary
// POST: /api/ai/suggest-skills
export const suggestSkills = async (req, res) => {
    try {
        const { professional_summary } = req.body;

        if (!professional_summary || !professional_summary.trim()) {
            return res.status(400).json({ message: 'Professional summary is required to suggest skills' });
        }

        const systemPrompt = `You are an expert technical recruiter and resume ATS specialist.
Analyze the user's professional summary and suggest relevant, high-impact skills categorized by domain (e.g., Frontend, Backend, Programming Languages, Databases, Tools & DevOps, Soft Skills).
You MUST respond with valid JSON matching the exact schema:
[
  {
    "category": "Frontend",
    "skills": ["HTML", "React", "JavaScript"]
  },
  {
    "category": "Backend",
    "skills": ["Node.js", "Python", "SQL"]
  }
]
Provide 3 to 5 relevant categories with 3 to 6 skills each. Return ONLY the JSON array, with no markdown, backticks, or other text before or after.`;

        const userPrompt = `Professional Summary:
${professional_summary.trim()}`;

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || 'gemini-2.5-flash',
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ]
        });

        let raw = response.choices[0]?.message?.content || "[]";
        raw = raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();

        let skills = [];
        try {
            skills = JSON.parse(raw);
        } catch {
            const match = raw.match(/\[[\s\S]*\]/);
            if (match) {
                skills = JSON.parse(match[0]);
            } else {
                throw new Error("Could not parse AI suggested skills as JSON");
            }
        }

        if (!Array.isArray(skills)) {
            skills = [];
        }

        return res.status(200).json({ skills });
    } catch (error) {
        console.error('Suggest skills error:', error);
        return res.status(500).json({ message: error.message || 'Failed to suggest skills' });
    }
};



// controller for generating a complete tailored resume with AI from scratch
// POST: /api/ai/generate-resume
export const generateResume = async (req, res) => {
    try {
        const { role, experienceLevel, skills, background, title } = req.body;
        const userId = req.userId;

        if (!role || !role.trim()) {
            return res.status(400).json({ message: 'Target role or profession is required' });
        }

        let userName = '';
        let userEmail = '';
        try {
            const user = await User.findById(userId);
            if (user) {
                userName = user.name || '';
                userEmail = user.email || '';
            }
        } catch (e) {
            // Ignore error
        }

        const systemPrompt = "You are an executive resume writer and ATS optimization expert. Your task is to generate a comprehensive, highly realistic, ATS-optimized, and impressive resume for a candidate targeting the specified role. Ensure all descriptions are quantifiable, action-oriented, and use bold formatting (**like this**) on key technical terms, tools, and metrics. You must respond with valid JSON matching the exact schema requested with no additional commentary.";

        const userPrompt = "Generate a complete, production-ready, ATS-tailored resume for:\n" +
            "Target Role / Profession: " + role.trim() + "\n" +
            "Experience Level: " + (experienceLevel || 'Mid-level (3-5 years)') + "\n" +
            (skills ? "Key Skills to highlight: " + skills.trim() + "\n" : "") +
            (background ? "Candidate Background / Notes: " + background.trim() + "\n" : "") +
            (userName ? "Candidate Full Name: " + userName + "\n" : "") +
            (userEmail ? "Candidate Email: " + userEmail + "\n" : "") +
            "\nProvide data strictly in the following JSON format:\n" +
            JSON.stringify({
              personal_info: {
                full_name: userName || "Alex Morgan",
                profession: role.trim(),
                email: userEmail || "alex.morgan.dev@gmail.com",
                phone: "+1 (555) 234-5678",
                location: "San Francisco, CA",
                linkedin: "https://linkedin.com/in/" + ((userName || "alex-morgan").toLowerCase().replace(/\s+/g, "-")),
                website: "https://" + ((userName || "alexmorgan").toLowerCase().replace(/\s+/g, "")) + ".dev",
                github: "https://github.com/" + ((userName || "alex-morgan").toLowerCase().replace(/\s+/g, "-"))
              },
              professional_summary: "Compelling 3-4 sentence professional summary with **bolded metrics and key skills**.",
              skills: [
                { category: "Core Specialization", skills: ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5"] },
                { category: "Cloud & DevOps", skills: ["Skill 1", "Skill 2", "Skill 3", "Skill 4"] },
                { category: "Databases & Tools", skills: ["Skill 1", "Skill 2", "Skill 3", "Skill 4"] },
                { category: "Methodologies & Architecture", skills: ["Skill 1", "Skill 2", "Skill 3", "Skill 4"] }
              ],
              experience: [
                {
                  company: "Top Tier Tech Corp",
                  position: role.trim(),
                  start_date: "2023-01",
                  end_date: "",
                  is_current: true,
                  description: "• Spearheaded end-to-end development of high-throughput systems, improving efficiency by **35%**.\n• Designed and deployed scalable **microservices and REST APIs** using modern best practices.\n• Collaborated with cross-functional product and engineering teams using **Git and CI/CD**.\n• Mentored junior engineers and instituted code quality standards."
                },
                {
                  company: "Innovative Solutions Inc.",
                  position: "Associate " + role.trim(),
                  start_date: "2021-03",
                  end_date: "2022-12",
                  is_current: false,
                  description: "• Built responsive, robust applications delivering high reliability across **50k+ daily users**.\n• Optimized database queries and caching layers, cutting API latency by **40%**.\n• Integrated third-party APIs and automated testing pipelines."
                }
              ],
              project: [
                {
                  name: "Enterprise Cloud Platform",
                  type: "Full Stack & Cloud Architecture",
                  date: "2024-06",
                  live_link: "https://demo-platform.vercel.app",
                  code_link: "https://github.com/demo/platform",
                  description: "• Developed a distributed cloud orchestration engine handling **10k+ requests/sec**.\n• Implemented secure **OAuth2 authentication** and role-based access control.\n• Automated deployments using **Docker, Kubernetes, and GitHub Actions**."
                },
                {
                  name: "AI Analytics Dashboard",
                  type: "Data Intelligence & Real-Time Visualization",
                  date: "2023-11",
                  live_link: "https://analytics-demo.vercel.app",
                  code_link: "https://github.com/demo/analytics",
                  description: "• Engineered real-time predictive analytics dashboard with interactive charts.\n• Integrated **machine learning models** for anomaly detection and automated reporting."
                }
              ],
              education: [
                {
                  institution: "University of Technology",
                  degree: "Bachelor of Science",
                  field: "Computer Science & Engineering",
                  graduation_date: "2021-05",
                  gpa: "3.8"
                }
              ],
              achievements: [
                "Recognized with **Engineer of the Quarter** award for delivering critical infrastructure ahead of schedule.",
                "Solved **300+ algorithms** problems on competitive programming platforms.",
                "Published technical article on scalable cloud architecture with **10k+ reads**."
              ],
              certificates: [
                { name: "AWS Certified Solutions Architect", link: "https://aws.amazon.com/certification" },
                { name: "Professional Cloud Developer Certification", link: "https://cloud.google.com/certification" }
              ],
              languages: ["English", "Spanish"],
              hobbies: ["Open Source Contribution", "Tech Blogging", "Chess"]
            }, null, 2);

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || 'gemini-2.5-flash',
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            response_format: { type: 'json_object' }
        });

        const rawContent = response.choices[0]?.message?.content || "{}";
        let parsedData;

        try {
            let clean = rawContent.trim();
            if (clean.startsWith('\`\`\`')) {
                clean = clean.replace(/^\`\`\`(?:json)?\s*/i, '').replace(/\s*\`\`\`$/, '');
            }
            parsedData = JSON.parse(clean);
        } catch (jsonErr) {
            const match = rawContent.match(/\{[\s\S]*\}/);
            if (match) {
                parsedData = JSON.parse(match[0]);
            } else {
                throw new Error('AI could not parse generated resume as JSON. Please try again.');
            }
        }

        const resumeTitle = title && title.trim() ? title.trim() : (role.trim() + ' Resume');

        const newResume = await Resume.create({
            userId,
            title: resumeTitle,
            template: 'classic',
            accent_color: '#1F2937',
            public: false,
            ...parsedData
        });

        return res.status(201).json({ 
            message: 'Resume generated successfully with AI', 
            resumeId: newResume._id,
            resume: newResume
        });
    } catch (error) {
        console.error('Generate resume with AI error:', error);
        return res.status(500).json({ message: error.message || 'Failed to generate resume with AI' });
    }
};
