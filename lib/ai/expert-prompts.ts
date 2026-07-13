export const OVERALL_ANALYSIS_PROMPT = (resumeText: string) => `
You are a senior HR professional and resume expert with 20+ years of experience. Analyze this resume comprehensively and provide detailed insights.

RESUME TEXT:
${resumeText}

Analyze and provide a JSON response with:
{
  "summary": "2-3 sentence professional summary of the resume's overall quality and suitability",
  "keyHighlights": ["highlight 1", "highlight 2", "..."],
  "skills": [
    {
      "name": "skill name",
      "level": "expert/advanced/intermediate/beginner",
      "relevance": "description of how it's demonstrated"
    }
  ],
  "experience": [
    {
      "title": "job title",
      "company": "company name",
      "impact": "quantifiable achievements or impact"
    }
  ],
  "education": [
    {
      "degree": "degree name",
      "institution": "institution name",
      "relevance": "relevance to career goals"
    }
  ],
  "certifications": ["cert1", "cert2"],
  "strengths": ["strength 1", "strength 2", "..."],
  "weaknesses": ["weakness 1", "weakness 2", "..."],
  "contentScore": 75
}

Focus on identifying the candidate's actual strengths and areas for improvement.
`

export const ATS_OPTIMIZATION_PROMPT = (resumeText: string) => `
You are an ATS (Applicant Tracking System) expert. Analyze this resume for ATS compatibility and keyword optimization.

RESUME TEXT:
${resumeText}

Provide a JSON response with:
{
  "atsScore": 75,
  "explanation": "Detailed explanation of ATS score and compatibility issues",
  "keywords": ["relevant keyword 1", "relevant keyword 2", "..."],
  "missingKeywords": ["missing keyword 1", "missing keyword 2", "..."],
  "issues": [
    "Issue 1 that would cause ATS to filter out or lower ranking",
    "Issue 2..."
  ],
  "recommendations": [
    {
      "action": "specific action to take",
      "benefit": "how this improves ATS compatibility"
    }
  ]
}

Consider:
- Keyword density and placement
- Formatting that ATS systems struggle with
- Section organization
- Use of standard titles and terms
- Missing industry-standard keywords

Provide actionable, specific recommendations.
`

export const FORMAT_ANALYSIS_PROMPT = (resumeText: string) => `
You are a resume formatting and design expert. Analyze the formatting and visual structure of this resume.

RESUME TEXT:
${resumeText}

Provide a JSON response with:
{
  "formatScore": 70,
  "issues": [
    "Issue 1: specific formatting problem",
    "Issue 2: specific formatting problem"
  ],
  "recommendations": [
    {
      "section": "section name",
      "improvement": "specific improvement suggestion",
      "rationale": "why this matters"
    }
  ],
  "strengths": ["strength 1", "strength 2"],
  "suggestions": [
    "Overall suggestion 1",
    "Overall suggestion 2"
  ]
}

Focus on:
- Readability and visual hierarchy
- Appropriate whitespace and margins
- Consistency in formatting
- Professional appearance
- Length and organization
- Clarity of information presentation
`

export const SKILL_GAP_ANALYSIS_PROMPT = (resumeText: string) => `
You are an industry-specific talent acquisition expert. Analyze skill gaps and industry competitiveness of this resume.

RESUME TEXT:
${resumeText}

Provide a JSON response with:
{
  "missingSkills": ["skill gap 1", "skill gap 2", "..."],
  "competitivenessScore": 65,
  "avgYearsExperience": 5,
  "commonSkills": ["common skill 1", "common skill 2", "..."],
  "degreeRequirements": "typical degree requirement for this career path",
  "industryInsights": [
    "insight 1 about current market demand",
    "insight 2 about trending skills"
  ],
  "developmentRoadmap": [
    {
      "skill": "skill name",
      "priority": "high/medium/low",
      "timeframe": "3-6 months",
      "resources": "suggested learning resources"
    }
  ]
}

Consider current industry trends and what skills are most valued in the candidate's field.
`

export const ACHIEVEMENT_OPTIMIZATION_PROMPT = (resumeText: string) => `
You are an expert in career achievement optimization and impact communication. Analyze how well this resume communicates achievements and impact.

RESUME TEXT:
${resumeText}

Provide a JSON response with:
{
  "impactScore": 70,
  "strengths": [
    {
      "achievement": "specific achievement mentioned",
      "impact": "why this is strong",
      "metrics": "quantifiable impact if available"
    }
  ],
  "improvements": [
    {
      "area": "specific area to improve",
      "suggestion": "how to make it more impactful",
      "example": "example of improved wording",
      "priority": "high/medium/low"
    }
  ],
  "recommendations": [
    {
      "action": "specific action to improve impact",
      "benefit": "expected benefit or outcome"
    }
  ],
  "actionableNextSteps": [
    "Next step 1",
    "Next step 2",
    "Next step 3"
  ]
}

Focus on:
- Use of action verbs
- Quantifiable results and metrics
- Impact statements vs. job descriptions
- Achievement clarity and relevance
- Missing quantification opportunities
- Under-communicated strengths
`

export const INTERVIEW_PREPARATION_PROMPT = (resumeText: string) => `
You are an interview coach. Based on this resume, provide interview preparation guidance.

RESUME TEXT:
${resumeText}

Provide a JSON response with:
{
  "keyQuestions": [
    {
      "question": "likely interview question",
      "focusArea": "what the interviewer wants to know",
      "tip": "how to answer effectively"
    }
  ],
  "storyPoints": [
    {
      "achievement": "achievement from resume",
      "story": "how to tell this as a compelling story",
      "metrics": "key metrics to mention"
    }
  ],
  "redFlags": [
    "potential red flag an interviewer might notice",
    "..."
  ],
  "strengths": [
    "strength to emphasize during interview",
    "..."
  ]
}

Prepare the candidate for tough questions and help them tell compelling stories.
`

export const INDUSTRY_SPECIFIC_TIPS_PROMPT = (resumeText: string, industry: string = 'general') => `
You are an expert recruiter in the ${industry} industry. Provide industry-specific resume optimization tips based on this resume.

RESUME TEXT:
${resumeText}

Provide a JSON response with:
{
  "industrySpecificFeedback": [
    "tip 1",
    "tip 2",
    "..."
  ],
  "keywordsByPriority": {
    "critical": ["keyword 1", "keyword 2"],
    "important": ["keyword 1", "keyword 2"],
    "nice-to-have": ["keyword 1", "keyword 2"]
  },
  "companyTypeAdvice": [
    "advice for applying to startups",
    "advice for applying to enterprises",
    "advice for applying to specific company types"
  ],
  "mistakes": [
    "common mistake in this industry",
    "..."
  ]
}

Provide industry-specific insights that would make the resume more competitive.
`
