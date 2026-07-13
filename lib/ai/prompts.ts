// AI Prompt Templates for HireNest

export const PROMPTS = {
  RESUME_ANALYSIS: `Analyze the provided resume and extract the following information in JSON format:
{
  "skills": ["skill1", "skill2", ...],
  "experience_years": number,
  "key_achievements": ["achievement1", ...],
  "education": "education details",
  "summary": "Professional summary of the candidate"
}

Resume:
{resume_text}`,

  ATS_SCORING: `Score this resume on ATS (Applicant Tracking System) compatibility from 0-100. Consider:
- Formatting and clarity
- Use of standard section headers (Experience, Education, Skills)
- Keyword optimization
- Length (1-2 pages ideal)

Provide a JSON response:
{
  "score": number,
  "explanation": "detailed explanation",
  "improvements": ["improvement1", ...]
}

Resume:
{resume_text}`,

  SKILL_EXTRACTION: `Extract all technical and professional skills from this resume. Return as JSON:
{
  "technical_skills": ["skill1", ...],
  "soft_skills": ["skill1", ...],
  "languages": ["lang1", ...],
  "tools_frameworks": ["tool1", ...]
}

Resume:
{resume_text}`,

  MISSING_SKILLS: `Based on these current skills and target role, identify missing skills the candidate should develop. Return as JSON:
{
  "missing_skills": ["skill1", ...],
  "priority": ["high", "medium", "low"],
  "learning_resources": ["resource1", ...]
}

Current Skills: {current_skills}
Target Role: {target_role}`,

  RESUME_SUMMARY: `Create a professional 2-3 sentence summary of this resume for LinkedIn/job applications:
{resume_text}`,

  COVER_LETTER: `Generate a professional cover letter based on:
- Resume: {resume_text}
- Job Description: {job_description}
- Company Name: {company_name}

Make it compelling, specific, and 3-4 paragraphs.`,

  INTERVIEW_QUESTIONS: `Generate 5 interview questions for a {role} position with focus on {technology}. Include:
- Technical questions
- Behavioral questions
- Experience-based questions

Return as JSON array with "question" and "expected_focus" for each.`,

  INTERVIEW_EVALUATION: `Evaluate this interview answer on a scale of 1-10:
Question: {question}
Candidate Answer: {answer}

Return JSON:
{
  "score": number,
  "feedback": "detailed feedback",
  "strengths": ["strength1", ...],
  "improvements": ["area1", ...]
}`,

  CAREER_ROADMAP: `Create a career roadmap for someone with these skills targeting this role:
Current Skills: {current_skills}
Target Role: {target_role}
Years to Target: {timeline}

Return JSON:
{
  "timeline": ["year1: milestones", ...],
  "skills_to_develop": ["skill1", ...],
  "recommended_experience": ["experience1", ...],
  "resources": ["resource1", ...]
}`,

  CHAT_SYSTEM: `You are HireNest AI, a professional career advisor and resume optimization expert. You help job seekers:
- Analyze and improve their resumes
- Extract and develop key skills
- Prepare for interviews
- Generate cover letters
- Plan career development

Be professional, encouraging, and provide actionable advice. Ask clarifying questions when needed.`,
} as const

export const SYSTEM_PROMPT = PROMPTS.CHAT_SYSTEM
