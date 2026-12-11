import User from "../models/User.js";
import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";

const ensureCredits = async (userId) => {
    const user = await User.findById(userId).select("credits plan planExpiresAt");
    if (!user) return { ok: false, status: 404, message: "User not found" };
    if ((user.credits ?? 0) <= 0) {
        return {
            ok: false,
            status: 403,
            message: "No credits remaining. Please upgrade your plan to continue.",
        };
    }
    return { ok: true, user };
};

const deductCredit = async (userId) => {
    const updated = await User.findOneAndUpdate(
        { _id: userId, credits: { $gt: 0 } },
        { $inc: { credits: -1 } },
        { new: true }
    ).select("credits");
    return updated?.credits ?? 0;
};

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



// controller for generating a complete tailored resume with AI from comprehensive user input
// POST: /api/ai/generate-resume
export const generateResume = async (req, res) => {
    try {
        const creditCheck = await ensureCredits(req.userId);
        if (!creditCheck.ok) {
            return res.status(creditCheck.status).json({ message: creditCheck.message });
        }

        const {
            fullName,
            email,
            phone,
            location,
            linkedin,
            github,
            portfolio,
            role,
            experienceLevel,
            professionalSummary,
            education,
            technicalSkills,
            workExperience,
            projects,
            certifications,
            achievements,
            internships,
            languages,
            jobDescription,
            title
        } = req.body;
        const userId = req.userId;

        if (!role || !role.trim()) {
            return res.status(400).json({ message: 'Target job title is required' });
        }

        let defaultUserName = '';
        let defaultUserEmail = '';
        try {
            const user = await User.findById(userId);
            if (user) {
                defaultUserName = user.name || '';
                defaultUserEmail = user.email || '';
            }
        } catch (e) {
            // Ignore error
        }

        const candidateName = (fullName && fullName.trim()) || defaultUserName || "Alex Morgan";
        const candidateEmail = (email && email.trim()) || defaultUserEmail || "alex.morgan.dev@gmail.com";
        const candidatePhone = (phone && phone.trim()) || "+1 (555) 234-5678";
        const candidateLocation = (location && location.trim()) || "San Francisco, CA";
        const candidateLinkedin = (linkedin && linkedin.trim()) || `https://linkedin.com/in/${candidateName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
        const candidateGithub = (github && github.trim()) || `https://github.com/${candidateName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
        const candidatePortfolio = (portfolio && portfolio.trim()) || `https://${candidateName.toLowerCase().replace(/[^a-z0-9]/g, '')}.dev`;

        const systemPrompt = `You are an elite executive resume writer and ATS (Applicant Tracking System) optimization specialist.
Your task is to take the candidate's provided information, enrich and polish it into an exceptional, quantified, interview-landing resume tailored specifically for the target job role and target job description (if provided).

CRITICAL ATS & QUALITY GUIDELINES:
1. Candidate Personal Info: Use the exact name, email, phone, location, LinkedIn, GitHub, and Portfolio URLs provided by the user.
2. Experience Level:
   - If 'Fresher / Entry-Level', focus heavily on projects, academic achievements, internships, and core coursework skills. If work experience is minimal, generate 1-2 realistic internship/junior experiences highlighting hands-on contributions.
   - If 'Experienced', emphasize measurable impacts, architecture decisions, team leadership, and quantifiable business outcomes.
3. Descriptions:
   - Every single bullet point MUST use the action-verb + context + metric/impact formula.
   - Use bold formatting (**like this**) for crucial technical tools, frameworks, and quantifiable metrics (e.g. **increased throughput by 42%**, deployed with **Docker and Kubernetes**).
4. Skills:
   - Group technical skills logically into 3 to 4 categories (e.g. "Frontend & UI", "Backend & APIs", "Cloud & DevOps", "Tools & Methodologies").
   - If the user gave technical skills, prioritize and expand on them with relevant complementary tools.
5. Work Experience & Internships:
   - Combine any provided work experience and internships into the experience list chronologically.
   - If the user supplied notes for work experience or internships, expand and elevate them into high-impact bullet points.
6. Projects:
   - If the user supplied specific projects (e.g. 'Spotify Clone' or custom project notes), you MUST feature those exact projects as the primary projects in the resume. Enrich their descriptions with modern tech stacks, quantifiable bullet points, live links, and github links. Do NOT replace user projects with generic projects.
7. Education, Certifications & Achievements:
   - If the user provided education, certifications, or achievements, incorporate them accurately and format them cleanly with dates, credentials, and institutions.
7. Target Job Description ATS Match:
   - If a target job description is provided, seamlessly weave high-value keywords and phrases into the professional summary, skills, and experience bullets to maximize ATS parsing score.
8. Output Format:
   - Respond strictly with valid JSON matching the exact schema requested below. Do NOT include markdown code fences or conversational text.`;

        const userPrompt = `Candidate Details:
- Target Job Title: ${role.trim()}
- Experience Level: ${experienceLevel || 'Experienced'}
- Full Name: ${candidateName}
- Email: ${candidateEmail}
- Phone: ${candidatePhone}
- Location: ${candidateLocation}
- LinkedIn: ${candidateLinkedin}
- GitHub: ${candidateGithub}
- Portfolio: ${candidatePortfolio}
${professionalSummary ? `- User's Professional Summary Notes: ${professionalSummary.trim()}` : ''}
${education ? `- Education Details: ${education.trim()}` : ''}
${technicalSkills ? `- Technical Skills: ${technicalSkills.trim()}` : ''}
${workExperience ? `- Work Experience Details: ${workExperience.trim()}` : ''}
${internships ? `- Internships Details: ${internships.trim()}` : ''}
${projects ? `- Projects Details: ${projects.trim()}` : ''}
${certifications ? `- Certifications: ${certifications.trim()}` : ''}
${achievements ? `- Achievements: ${achievements.trim()}` : ''}
${languages ? `- Languages Known: ${languages.trim()}` : ''}
${jobDescription ? `- Target Job Description (Optimize ATS keywords for this!): ${jobDescription.trim()}` : ''}

Generate structured JSON matching this exact schema:
{
  "personal_info": {
    "full_name": "${candidateName}",
    "profession": "${role.trim()}",
    "email": "${candidateEmail}",
    "phone": "${candidatePhone}",
    "location": "${candidateLocation}",
    "linkedin": "${candidateLinkedin}",
    "linkedin_username": "${candidateName.toLowerCase().replace(/[^a-z0-9]/g, '-')}",
    "website": "${candidatePortfolio}",
    "website_name": "Portfolio",
    "github": "${candidateGithub}",
    "github_username": "${candidateName.toLowerCase().replace(/[^a-z0-9]/g, '-')}"
  },
  "professional_summary": "Compelling 3-4 sentence professional summary with **bolded metrics and key skills**.",
  "skills": [
    { "category": "Core Specialization", "skills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5"] },
    { "category": "Cloud & DevOps", "skills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4"] },
    { "category": "Databases & Tools", "skills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4"] },
    { "category": "Methodologies & Architecture", "skills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4"] }
  ],
  "experience": [
    {
      "company": "Company Name",
      "position": "Job Title",
      "start_date": "2023-01",
      "end_date": "",
      "is_current": true,
      "description": "• Accomplished [X] as measured by [Y] by doing [Z] with **Key Tech**.\\n• Delivered scalable feature that **improved conversion by 28%**.\\n• Automated deployment workflows using **Docker and GitHub Actions**."
    }
  ],
  "project": [
    {
      "name": "Project Name",
      "type": "Web Application / System Architecture",
      "date": "2024-05",
      "live_link": "https://demo.example.com",
      "code_link": "https://github.com/example/project",
      "description": "• Built high-performance application with **React and Node.js**, serving **15k+ monthly users**.\\n• Engineered real-time pipeline cutting data synchronization latency by **45%**."
    }
  ],
  "education": [
    {
      "institution": "University / Institution Name",
      "degree": "Degree (e.g. Bachelor of Technology)",
      "field": "Computer Science / Relevant Field",
      "graduation_date": "2023-05",
      "gpa": "3.8 / 4.0"
    }
  ],
  "achievements": [
    "Recognized with **Top Performer** award for accelerating project delivery by 3 weeks.",
    "Won **1st Place** at national hackathon competing against 120+ teams."
  ],
  "certificates": [
    { "name": "AWS Certified Solutions Architect", "link": "https://aws.amazon.com/certification" }
  ],
  "languages": ["English (Native)", "Spanish (Professional)"],
  "hobbies": ["Open Source Contribution", "Tech Blogging", "Mentoring"]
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
                throw new Error('AI could not parse generated resume as JSON. Please try again.');
            }
        }

        // Ensure personal info respects user provided overrides
        if (!parsedData.personal_info) parsedData.personal_info = {};
        parsedData.personal_info.full_name = candidateName;
        parsedData.personal_info.email = candidateEmail;
        parsedData.personal_info.phone = candidatePhone;
        parsedData.personal_info.location = candidateLocation;
        parsedData.personal_info.linkedin = candidateLinkedin;
        parsedData.personal_info.github = candidateGithub;
        parsedData.personal_info.website = candidatePortfolio;
        if (!parsedData.personal_info.profession) {
            parsedData.personal_info.profession = role.trim();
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

        const remainingCredits = await deductCredit(req.userId);

        return res.status(201).json({
            message: 'Resume generated successfully',
            resumeId: newResume._id,
            resume: newResume,
            remainingCredits,
        });

    } catch (error) {
        console.error('Error generating resume with AI:', error);
        return res.status(500).json({
            message: error.message || 'Failed to generate resume with AI'
        });
    }
};


// Controller for comprehensive ATS Scoring & Analysis with Tavily Live Web Intelligence
// POST: /api/ai/ats-score

// Helper: Query Tavily Search API for real-time market recruiting keywords and ATS requirements
const searchTavilyJobMarketData = async (targetRole) => {
    const apiKey = process.env.TAVILY_API_KEY || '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';
    if (!apiKey) return null;

    try {
        const query = `${targetRole.trim()} job description skills keywords ATS requirements`;
        console.log(`[Tavily Search] Querying live web for: "${query}"`);

        const res = await fetch('https://api.tavily.com/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                api_key: apiKey,
                query: query,
                search_depth: 'basic',
                include_answer: true,
                max_results: 4
            })
        });

        if (!res.ok) {
            console.warn(`[Tavily Search] API returned status: ${res.status}`);
            return null;
        }

        const data = await res.json();
        console.log(`[Tavily Search] Found ${data.results?.length || 0} live market results`);
        return {
            query,
            answer: data.answer || '',
            results: (data.results || []).map(r => ({
                title: r.title,
                url: r.url,
                snippet: r.content
            }))
        };
    } catch (err) {
        console.error('[Tavily Search] API error:', err.message);
        return null;
    }
};

export const calculateAtsScore = async (req, res) => {
    try {
        const creditCheck = await ensureCredits(req.userId);
        if (!creditCheck.ok) {
            return res.status(creditCheck.status).json({ message: creditCheck.message });
        }

        const { resumeText, jobTitle, jobDescription } = req.body;

        if (!resumeText || !resumeText.trim()) {
            return res.status(400).json({ message: "Resume content is required for ATS scoring" });
        }

        const targetTitle = (jobTitle && jobTitle.trim()) || "Software Professional";
        const targetJD = (jobDescription && jobDescription.trim()) || "";

        // Query live web intelligence via Tavily API
        const tavilyMarketData = await searchTavilyJobMarketData(targetTitle);

        let tavilyContext = "";
        if (tavilyMarketData && (tavilyMarketData.answer || (tavilyMarketData.results && tavilyMarketData.results.length > 0))) {
            tavilyContext = `
REAL-TIME MARKET RECRUITING INTELLIGENCE (FROM TAVILY LIVE SEARCH API):
${tavilyMarketData.answer ? `Market Synthesis:\n${tavilyMarketData.answer}\n` : ''}
Current Live Job Postings & ATS Keywords Snippets:
${tavilyMarketData.results.map((r, i) => `[${i + 1}] ${r.title}: ${r.snippet}`).join('\n\n')}
`;
        }

        const systemPrompt = `You are a Principal Technical Recruiter and Chief Architect of enterprise Applicant Tracking Systems (ATS) used by Fortune 500 tech companies (such as Greenhouse, Workday, Lever, and Taleo).

You have access to REAL-TIME LIVE MARKET DATA retrieved via the Tavily Search API for the target role: "${targetTitle}".

Your task is to analyze the candidate's resume text against real-world ATS filtering algorithms, keyword taxonomy engines, and real-time live market expectations.

EVALUATION RULES (Realistic Enterprise ATS Standards):
1. Keyword Relevance & Frequency (Weight: 30%):
   - Match specific technical hard skills, frameworks, tooling, and methodologies against both the live Tavily web search results and target requirements.
   - Check if keywords are naturally integrated into contextual bullet points rather than isolated keyword stuffing.
2. Quantifiable Impact & Metrics (Weight: 25%):
   - Check for measurable outcomes (% improvements, revenue, latency reduction, user scale, efficiency metrics).
   - ATS parsers favor statements with formula: Action Verb + Context + Measurable Result (Google's X-Y-Z formula).
3. Structural ATS Parseability (Weight: 20%):
   - Standard section hierarchy (Summary, Skills, Experience, Education, Projects).
   - Clear job titles, date ranges, and institutional credentials.
4. Content Depth & Recency (Weight: 15%):
   - Relevance of recent experiences and modern technical stack depth.
5. Tone, Conciseness & Action Verbs (Weight: 10%):
   - Strong active verbs (Engineered, Architected, Spearheaded, Optimized) vs weak passive phrasing (Helped with, Handled, Worked on).

OUTPUT FORMAT:
Respond STRICTLY with valid JSON (no markdown formatting, no code fences):
{
  "overallScore": 82,
  "verdict": "Interview Ready",
  "summary": "2-3 sentences providing an executive summary of how this resume performs in enterprise ATS scanners using live web benchmarks.",
  "breakdown": [
    { "category": "Keyword & Skill Match", "score": 85, "max": 100, "status": "Strong", "detail": "Specific observation on technical keyword density." },
    { "category": "Quantifiable Impact & Metrics", "score": 75, "max": 100, "status": "Good", "detail": "Observation on metrics, % gains, and scale." },
    { "category": "ATS Structural Formatting", "score": 90, "max": 100, "status": "Excellent", "detail": "Evaluation of section clarity and readability." },
    { "category": "Experience & Tech Depth", "score": 80, "max": 100, "status": "Good", "detail": "Depth of tools, frameworks, and responsibilities." },
    { "category": "Action Verb & Impact Formula", "score": 85, "max": 100, "status": "Strong", "detail": "Use of strong verbs and concise bullet structure." }
  ],
  "topMatchingKeywords": ["React.js", "Node.js", "Docker", "REST APIs", "Git"],
  "missingKeywords": ["AWS", "Microservices", "CI/CD", "Redis", "Unit Testing"],
  "liveMarketKeywordsRetrieved": ["Kubernetes", "TypeScript", "GraphQL", "Next.js", "PostgreSQL"],
  "strengths": [
    "Strong technical stack clearly organized with modern frontend and backend tools.",
    "Good use of action verbs at the beginning of each experience bullet point."
  ],
  "criticalImprovements": [
    "Add more quantifiable business metrics (e.g., latency reduction by X%, conversion uplift, traffic volume).",
    "Incorporate live industry keywords highlighted by real-time recruiting trends."
  ],
  "sectionRecommendations": {
    "summary": "Brief feedback on summary section.",
    "experience": "Actionable advice for work experience bullets.",
    "skills": "Advice for skill categorization.",
    "projects": "Advice on project descriptions and metrics."
  }
}`;

        const userPrompt = `Candidate Target Role: ${targetTitle}
${targetJD ? `Target Job Description Provided by User:\n${targetJD}\n` : ''}
${tavilyContext ? `${tavilyContext}\n` : ''}

Candidate Resume Text:
"""
${resumeText.substring(0, 15000)}
"""

Perform a thorough, realistic ATS audit grounded in live market intelligence from Tavily and return the structured JSON evaluation.`;

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || "gemini-2.5-flash",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            response_format: { type: "json_object" }
        });

        const rawContent = response.choices[0]?.message?.content || "{}";
        let parsed;
        try {
            let clean = rawContent.trim();
            if (clean.startsWith('```')) {
                clean = clean.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
            }
            parsed = JSON.parse(clean);
        } catch (e) {
            const match = rawContent.match(/\{[\s\S]*\}/);
            if (match) parsed = JSON.parse(match[0]);
            else throw new Error("Could not parse ATS evaluation result");
        }

        // Attach Tavily search intelligence metadata for frontend transparency
        if (tavilyMarketData) {
            parsed.tavily = {
                enabled: true,
                query: tavilyMarketData.query,
                summary: tavilyMarketData.answer,
                sources: (tavilyMarketData.results || []).map(r => ({
                    title: r.title,
                    url: r.url
                }))
            };
        }

        const remainingCredits = await deductCredit(req.userId);

        return res.status(200).json({
            message: "ATS score calculated successfully with Tavily Live Search",
            data: parsed,
            remainingCredits,
        });
    } catch (error) {
        console.error("ATS Score calculation error:", error);
        return res.status(500).json({
            message: error.message || "Failed to calculate ATS score"
        });
    }
};

// controller for generating a tailored cover letter from resume + job description
// POST: /api/ai/generate-cover-letter
export const generateCoverLetter = async (req, res) => {
    try {
        const userId = req.userId;
        const creditCheck = await ensureCredits(userId);
        if (!creditCheck.ok) {
            return res.status(creditCheck.status).json({ message: creditCheck.message });
        }
        const {
            resumeId,
            senderInfo,
            jobTitle,
            companyName,
            hiringManager,
            jobDescription,
            tone = "professional",
        } = req.body;

        let resumeContext = "";
        if (resumeId) {
            const resume = await Resume.findOne({ _id: resumeId, userId });
            if (resume) {
                resumeContext = JSON.stringify({
                    name: resume.personal_info?.full_name,
                    profession: resume.personal_info?.profession,
                    summary: resume.professional_summary,
                    skills: resume.skills,
                    experience: resume.experience,
                    projects: resume.project,
                    education: resume.education,
                    achievements: resume.achievements,
                });
            }
        } else if (senderInfo) {
            resumeContext = JSON.stringify(senderInfo);
        }

        if (!jobTitle && !companyName && !jobDescription && !resumeContext) {
            return res.status(400).json({
                message: "Please provide at least a target job title, job description, or linked resume.",
            });
        }

        const systemPrompt = `You are an expert executive career coach and cover letter writer.
Write a compelling, tailored, 1-page cover letter in a ${tone} tone.
Return ONLY valid JSON matching this exact schema (no markdown fences, no extra commentary):
{
  "salutation": "Dear [Hiring Manager Name or Hiring Manager],",
  "opening_paragraph": "Engaging opening hook mentioning the specific role, company, and strongest value proposition (2-3 sentences).",
  "body_paragraphs": [
    "First body paragraph connecting relevant experience, quantifiable achievements, and projects from the candidate's background to the job requirements (3-4 sentences).",
    "Second body paragraph highlighting technical/domain skills, cultural fit, and why this company/role is an ideal match (2-3 sentences)."
  ],
  "closing_paragraph": "Confident call to action thanking the reader and expressing enthusiasm for an interview (1-2 sentences).",
  "sign_off": "Sincerely,"
}`;

        const userPrompt = `Target Role: ${jobTitle || "Not specified"}
Company Name: ${companyName || "Not specified"}
Hiring Manager: ${hiringManager || "Hiring Manager"}
Tone: ${tone}
Job Description:
${jobDescription || "Not provided - write a strong general tailored letter for the role."}

Candidate Resume / Background:
${resumeContext || "Not provided - write a strong adaptable template."}`;

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || "gemini-2.5-flash",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            response_format: { type: "json_object" },
        });

        const rawContent = response.choices[0]?.message?.content || "{}";
        let parsed;
        try {
            let clean = rawContent.trim();
            if (clean.startsWith("```")) {
                clean = clean.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
            }
            parsed = JSON.parse(clean);
        } catch (e) {
            const match = rawContent.match(/\{[\s\S]*\}/);
            if (match) parsed = JSON.parse(match[0]);
            else throw new Error("Failed to parse generated cover letter");
        }

        const remainingCredits = await deductCredit(userId);

        return res.status(200).json({
            message: "Cover letter generated successfully",
            coverLetterContent: {
                salutation: parsed.salutation || `Dear ${hiringManager || "Hiring Manager"},`,
                opening_paragraph: parsed.opening_paragraph || "",
                body_paragraphs: Array.isArray(parsed.body_paragraphs)
                    ? parsed.body_paragraphs
                    : [parsed.body_paragraphs || ""],
                closing_paragraph: parsed.closing_paragraph || "",
                sign_off: parsed.sign_off || "Sincerely,",
            },
            remainingCredits,
        });
    } catch (error) {
        console.error("Generate cover letter error:", error);
        return res.status(500).json({
            message: error.message || "Failed to generate cover letter",
        });
    }
};

// controller for enhancing a specific cover letter paragraph
// POST: /api/ai/enhance-cover-letter
export const enhanceCoverLetter = async (req, res) => {
    try {
        const { text, section = "paragraph", tone = "professional", jobTitle = "", companyName = "" } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({ message: "Missing text to enhance" });
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || "gemini-2.5-flash",
            messages: [
                {
                    role: "system",
                    content: `You are an expert cover letter editor. Improve the following cover letter ${section} to be more impactful, concise, and persuasive in a ${tone} tone${jobTitle ? ` for a ${jobTitle} role` : ""}${companyName ? ` at ${companyName}` : ""}. Return ONLY the improved text with no quotes or commentary.`,
                },
                {
                    role: "user",
                    content: text.trim(),
                },
            ],
        });

        let enhancedContent = response.choices[0]?.message?.content || "";
        enhancedContent = enhancedContent.trim().replace(/^["']|["']$/g, "");

        return res.status(200).json({ enhancedContent });
    } catch (error) {
        console.error("Enhance cover letter error:", error);
        return res.status(500).json({
            message: error.message || "Failed to enhance cover letter",
        });
    }
};

// controller for tailoring an existing resume to a target job description
// POST: /api/ai/tailor-resume
export const tailorExistingResume = async (req, res) => {
    try {
        const creditCheck = await ensureCredits(req.userId);
        if (!creditCheck.ok) {
            return res.status(creditCheck.status).json({ message: creditCheck.message });
        }

        const { resumeData, jobTitle = "", jobDescription } = req.body;
        if (!resumeData || !jobDescription || !jobDescription.trim()) {
            return res.status(400).json({
                message: "Resume data and target job description are required.",
            });
        }

        const systemPrompt = `You are an expert ATS resume strategist. Analyze the candidate's current resume against the target job description without inventing fake jobs or degrees.
Return ONLY valid JSON matching this exact schema:
{
  "matchScoreBefore": 68,
  "matchScoreAfter": 89,
  "missingKeywords": ["Keyword 1", "Keyword 2"],
  "suggestedSummary": "A concise 2-3 sentence ATS-aligned professional summary tailored to the target role.",
  "suggestedSkillsToAdd": [
    { "category": "Relevant Category", "skills": ["Skill 1", "Skill 2"] }
  ],
  "experienceEnhancements": [
    { "index": 0, "improvedDescription": "• Improved bullet 1\n• Improved bullet 2" }
  ]
}`;

        const userPrompt = `Target Job Title: ${jobTitle || "Not specified"}
Job Description:
${jobDescription.trim()}

Current Resume JSON:
${JSON.stringify({
    profession: resumeData.personal_info?.profession,
    summary: resumeData.professional_summary,
    skills: resumeData.skills,
    experience: resumeData.experience,
    projects: resumeData.project,
})}`;

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL || "gemini-2.5-flash",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            response_format: { type: "json_object" },
        });

        const rawContent = response.choices[0]?.message?.content || "{}";
        let parsed;
        try {
            let clean = rawContent.trim();
            if (clean.startsWith("```")) {
                clean = clean.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
            }
            parsed = JSON.parse(clean);
        } catch {
            const match = rawContent.match(/\{[\s\S]*\}/);
            if (match) parsed = JSON.parse(match[0]);
            else throw new Error("Failed to parse tailored resume suggestions");
        }

        const remainingCredits = await deductCredit(req.userId);

        return res.status(200).json({
            message: "Resume tailored successfully",
            tailoring: {
                matchScoreBefore: Number(parsed.matchScoreBefore) || 65,
                matchScoreAfter: Number(parsed.matchScoreAfter) || 85,
                missingKeywords: Array.isArray(parsed.missingKeywords) ? parsed.missingKeywords : [],
                suggestedSummary: parsed.suggestedSummary || "",
                suggestedSkillsToAdd: Array.isArray(parsed.suggestedSkillsToAdd)
                    ? parsed.suggestedSkillsToAdd
                    : [],
                experienceEnhancements: Array.isArray(parsed.experienceEnhancements)
                    ? parsed.experienceEnhancements
                    : [],
            },
            remainingCredits,
        });
    } catch (error) {
        console.error("Tailor resume error:", error);
        return res.status(500).json({
            message: error.message || "Failed to tailor resume",
        });
    }
};
