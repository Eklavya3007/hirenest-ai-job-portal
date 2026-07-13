'use server'

import { generateText } from 'ai'
import { openai } from '@ai-sdk/openai'
import * as prompts from './expert-prompts'

interface ExpertAnalysisResult {
  summary: string
  keyHighlights: string[]
  skills: Array<{ name: string; level: string; relevance: string }>
  experience: Array<{ title: string; company: string; impact: string }>
  education: Array<{ degree: string; institution: string; relevance: string }>
  certifications: string[]
  
  atsScore: number
  atsExplanation: string
  keywords: string[]
  missingKeywords: string[]
  
  strengths: string[]
  weaknesses: string[]
  missingSkills: string[]
  suggestedImprovements: Array<{ area: string; suggestion: string; priority: 'high' | 'medium' | 'low' }>
  
  formatIssues: string[]
  actionableRecommendations: Array<{ action: string; benefit: string }>
  
  overallScore: number
  impactScore: number
  formatScore: number
  competitivenessScore: number
  industryBenchmark: {
    averageYearsExperience: number
    commonSkills: string[]
    degreeRequirements: string
  }
}

export async function analyzeResumeExpert(resumeText: string): Promise<ExpertAnalysisResult> {
  try {
    // Get overall analysis
    const { text: overallAnalysis } = await generateText({
      model: openai('gpt-4-turbo'),
      messages: [
        {
          role: 'user',
          content: prompts.OVERALL_ANALYSIS_PROMPT(resumeText),
        },
      ],
      temperature: 0.7,
    })

    // Get ATS analysis
    const { text: atsAnalysis } = await generateText({
      model: openai('gpt-4-turbo'),
      messages: [
        {
          role: 'user',
          content: prompts.ATS_OPTIMIZATION_PROMPT(resumeText),
        },
      ],
      temperature: 0.7,
    })

    // Get formatting analysis
    const { text: formatAnalysis } = await generateText({
      model: openai('gpt-4-turbo'),
      messages: [
        {
          role: 'user',
          content: prompts.FORMAT_ANALYSIS_PROMPT(resumeText),
        },
      ],
      temperature: 0.7,
    })

    // Get skill gap analysis
    const { text: skillGapAnalysis } = await generateText({
      model: openai('gpt-4-turbo'),
      messages: [
        {
          role: 'user',
          content: prompts.SKILL_GAP_ANALYSIS_PROMPT(resumeText),
        },
      ],
      temperature: 0.7,
    })

    // Get achievement optimization
    const { text: achievementAnalysis } = await generateText({
      model: openai('gpt-4-turbo'),
      messages: [
        {
          role: 'user',
          content: prompts.ACHIEVEMENT_OPTIMIZATION_PROMPT(resumeText),
        },
      ],
      temperature: 0.7,
    })

    // Parse and structure the results
    const result = parseAnalysisResults(
      overallAnalysis,
      atsAnalysis,
      formatAnalysis,
      skillGapAnalysis,
      achievementAnalysis,
      resumeText
    )

    return result
  } catch (error) {
    console.error('[Expert Analyzer] Error:', error)
    throw new Error('Failed to analyze resume')
  }
}

function parseAnalysisResults(
  overall: string,
  ats: string,
  format: string,
  skillGap: string,
  achievement: string,
  resumeText: string
): ExpertAnalysisResult {
  try {
    // Extract JSON from responses (models might include markdown formatting)
    const extractJSON = (text: string) => {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
      return {}
    }

    const overallData = extractJSON(overall)
    const atsData = extractJSON(ats)
    const formatData = extractJSON(format)
    const skillGapData = extractJSON(skillGap)
    const achievementData = extractJSON(achievement)

    // Calculate scores
    const overallScore = calculateOverallScore(overallData, atsData, formatData)
    const impactScore = calculateImpactScore(achievementData, skillGapData)
    const formatScore = formatData.formatScore || 70

    return {
      summary: overallData.summary || 'Resume analysis complete.',
      keyHighlights: overallData.keyHighlights || [],
      skills: overallData.skills || [],
      experience: overallData.experience || [],
      education: overallData.education || [],
      certifications: overallData.certifications || [],

      atsScore: atsData.atsScore || 65,
      atsExplanation: atsData.explanation || 'ATS optimization opportunities identified.',
      keywords: atsData.keywords || [],
      missingKeywords: atsData.missingKeywords || [],

      strengths: overallData.strengths || [],
      weaknesses: overallData.weaknesses || [],
      missingSkills: skillGapData.missingSkills || [],
      suggestedImprovements: achievementData.improvements || [],

      formatIssues: formatData.issues || [],
      actionableRecommendations: achievementData.recommendations || [],

      overallScore,
      impactScore,
      formatScore,
      competitivenessScore: skillGapData.competitivenessScore || 60,
      industryBenchmark: {
        averageYearsExperience: skillGapData.avgYearsExperience || 5,
        commonSkills: skillGapData.commonSkills || [],
        degreeRequirements: skillGapData.degreeRequirements || 'Bachelor\'s degree',
      },
    }
  } catch (error) {
    console.error('[Parse Error]:', error)
    // Return default structure on parse error
    return getDefaultAnalysis()
  }
}

function calculateOverallScore(overall: any, ats: any, format: any): number {
  const weights = { ats: 0.4, format: 0.3, content: 0.3 }
  const atsScore = ats.atsScore || 65
  const formatScore = format.formatScore || 70
  const contentScore = overall.contentScore || 75

  return Math.round(
    atsScore * weights.ats + formatScore * weights.format + contentScore * weights.content
  )
}

function calculateImpactScore(achievement: any, skillGap: any): number {
  const achievementScore = achievement.impactScore || 70
  const skillScore = Math.max(0, 100 - (skillGap.missingSkills?.length || 0) * 5)

  return Math.round((achievementScore + skillScore) / 2)
}

function getDefaultAnalysis(): ExpertAnalysisResult {
  return {
    summary: 'Resume analysis initiated.',
    keyHighlights: [],
    skills: [],
    experience: [],
    education: [],
    certifications: [],

    atsScore: 65,
    atsExplanation: 'Analyzing ATS compatibility...',
    keywords: [],
    missingKeywords: [],

    strengths: [],
    weaknesses: [],
    missingSkills: [],
    suggestedImprovements: [],

    formatIssues: [],
    actionableRecommendations: [],

    overallScore: 65,
    impactScore: 65,
    formatScore: 70,
    competitivenessScore: 60,
    industryBenchmark: {
      averageYearsExperience: 5,
      commonSkills: [],
      degreeRequirements: 'Bachelor\'s degree',
    },
  }
}
