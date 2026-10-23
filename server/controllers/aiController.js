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

