import { generateText, streamText } from 'ai'
import { google } from '@ai-sdk/google'
import { PROMPTS } from './prompts'

// Initialize AI model - using Vercel AI Gateway
const model = "google/gemini-2.5-flash-lite";

export async function analyzeResume(resumeText: string) {
  const prompt = PROMPTS.RESUME_ANALYSIS.replace('{resume_text}', resumeText)

  const response = await generateText({
    model,
    prompt,
    temperature: 0.3,
  })

  try {
    return JSON.parse(response.text)
  } catch {
    return { raw: response.text }
  }
}

export async function scoreResumeATS(resumeText: string) {
  const prompt = PROMPTS.ATS_SCORING.replace('{resume_text}', resumeText)

  const response = await generateText({
    model,
    prompt,
    temperature: 0.3,
  })

  try {
    return JSON.parse(response.text)
  } catch {
    return { raw: response.text }
  }
}

export async function extractSkills(resumeText: string) {
  const prompt = PROMPTS.SKILL_EXTRACTION.replace('{resume_text}', resumeText)

  const response = await generateText({
    model,
    prompt,
    temperature: 0.2,
  })

  try {
    return JSON.parse(response.text)
  } catch {
    return { raw: response.text }
  }
}

export async function getMissingSkills(
  currentSkills: string,
  targetRole: string
) {
  const prompt = PROMPTS.MISSING_SKILLS.replace('{current_skills}', currentSkills)
    .replace('{target_role}', targetRole)

  const response = await generateText({
    model,
    prompt,
    temperature: 0.3,
  })

  try {
    return JSON.parse(response.text)
  } catch {
    return { raw: response.text }
  }
}

export async function generateResumeSummary(resumeText: string) {
  const prompt = PROMPTS.RESUME_SUMMARY.replace('{resume_text}', resumeText)

  const response = await generateText({
    model,
    prompt,
    temperature: 0.7,
  })

  return response.text
}

export async function generateCoverLetter(
  resumeText: string,
  jobDescription: string,
  companyName: string
) {
  const prompt = PROMPTS.COVER_LETTER.replace('{resume_text}', resumeText)
    .replace('{job_description}', jobDescription)
    .replace('{company_name}', companyName)

  const response = await generateText({
    model,
    prompt,
    temperature: 0.7,
  })

  return response.text
}

export async function generateInterviewQuestions(role: string, technology: string) {
  const prompt = PROMPTS.INTERVIEW_QUESTIONS.replace('{role}', role).replace(
    '{technology}',
    technology
  )

  const response = await generateText({
    model,
    prompt,
    temperature: 0.5,
  })

  try {
    return JSON.parse(response.text)
  } catch {
    return { raw: response.text }
  }
}

export async function evaluateInterviewAnswer(
  question: string,
  answer: string
) {
  const prompt = PROMPTS.INTERVIEW_EVALUATION.replace('{question}', question).replace(
    '{answer}',
    answer
  )

  const response = await generateText({
    model,
    prompt,
    temperature: 0.3,
  })

  try {
    return JSON.parse(response.text)
  } catch {
    return { raw: response.text }
  }
}

export async function generateCareerRoadmap(
  currentSkills: string,
  targetRole: string,
  timeline: string
) {
  const prompt = PROMPTS.CAREER_ROADMAP.replace('{current_skills}', currentSkills)
    .replace('{target_role}', targetRole)
    .replace('{timeline}', timeline)

  const response = await generateText({
    model,
    prompt,
    temperature: 0.4,
  })

  try {
    return JSON.parse(response.text)
  } catch {
    return { raw: response.text }
  }
}

// Streaming functions for real-time responses
export async function* streamChatResponse(messages: Array<{ role: string; content: string }>) {
  const response = await streamText({
    model,
    system: PROMPTS.CHAT_SYSTEM,
    messages: messages as any,
    temperature: 0.6,
  })

  for await (const chunk of response.textStream) {
    yield chunk
  }
}

export async function streamAnalysisResponse(resumeText: string) {
  const prompt = PROMPTS.RESUME_ANALYSIS.replace('{resume_text}', resumeText)

  const response = await streamText({
    model,
    prompt,
    temperature: 0.3,
  })

  return response.textStream
}
