'use server'

import { analyzeResumeExpert } from '@/lib/ai/expert-analyzer'
import { db, pool } from '@/lib/db'
import * as schema from '@/lib/db/schema'
import { v4 as uuidv4 } from 'uuid'

export async function analyzeResumeAction(
  resumeId: string,
  userId: string,
  resumeText: string
) {
  try {
    // Perform expert analysis
    const analysis = await analyzeResumeExpert(resumeText)

    // Store analysis in database
    const analysisId = uuidv4()

    await pool.query(
      `INSERT INTO public."resumeAnalysis" (
        "id", "resumeId", "userId",
        "atsScore", "overallScore", "impactScore", "formatScore",
        "summary", "keyHighlights", "skills", "experience", "education", "certifications",
        "atsExplanation", "keywords", "missingKeywords",
        "strengths", "weaknesses", "missingSkills", "suggestedImprovements",
        "formatIssues", "actionableRecommendations",
        "competitivenessScore", "industryBenchmark",
        "createdAt", "updatedAt"
      ) VALUES (
        $1, $2, $3,
        $4, $5, $6, $7,
        $8, $9, $10, $11, $12, $13,
        $14, $15, $16,
        $17, $18, $19, $20,
        $21, $22,
        $23, $24,
        NOW(), NOW()
      )`,
      [
        analysisId,
        resumeId,
        userId,
        analysis.atsScore,
        analysis.overallScore,
        analysis.impactScore,
        analysis.formatScore,
        analysis.summary,
        JSON.stringify(analysis.keyHighlights),
        JSON.stringify(analysis.skills),
        JSON.stringify(analysis.experience),
        JSON.stringify(analysis.education),
        JSON.stringify(analysis.certifications),
        analysis.atsExplanation,
        JSON.stringify(analysis.keywords),
        JSON.stringify(analysis.missingKeywords),
        JSON.stringify(analysis.strengths),
        JSON.stringify(analysis.weaknesses),
        JSON.stringify(analysis.missingSkills),
        JSON.stringify(analysis.suggestedImprovements),
        JSON.stringify(analysis.formatIssues),
        JSON.stringify(analysis.actionableRecommendations),
        analysis.competitivenessScore,
        JSON.stringify(analysis.industryBenchmark),
      ]
    )

    return {
      success: true,
      analysisId,
      analysis,
    }
  } catch (error) {
    console.error('[Resume Analysis Error]:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to analyze resume',
    }
  }
}

export async function getAnalysisById(analysisId: string, userId: string) {
  try {
    const result = await pool.query(
      `SELECT * FROM public."resumeAnalysis" WHERE "id" = $1 AND "userId" = $2`,
      [analysisId, userId]
    )

    if (result.rows.length === 0) {
      return { success: false, error: 'Analysis not found' }
    }

    const row = result.rows[0]

    // Parse JSON fields
    const analysis = {
      id: row.id,
      resumeId: row.resumeId,
      userId: row.userId,
      atsScore: row.atsScore,
      overallScore: row.overallScore,
      impactScore: row.impactScore,
      formatScore: row.formatScore,
      summary: row.summary,
      keyHighlights: JSON.parse(row.keyHighlights || '[]'),
      skills: JSON.parse(row.skills || '[]'),
      experience: JSON.parse(row.experience || '[]'),
      education: JSON.parse(row.education || '[]'),
      certifications: JSON.parse(row.certifications || '[]'),
      atsExplanation: row.atsExplanation,
      keywords: JSON.parse(row.keywords || '[]'),
      missingKeywords: JSON.parse(row.missingKeywords || '[]'),
      strengths: JSON.parse(row.strengths || '[]'),
      weaknesses: JSON.parse(row.weaknesses || '[]'),
      missingSkills: JSON.parse(row.missingSkills || '[]'),
      suggestedImprovements: JSON.parse(row.suggestedImprovements || '[]'),
      formatIssues: JSON.parse(row.formatIssues || '[]'),
      actionableRecommendations: JSON.parse(row.actionableRecommendations || '[]'),
      competitivenessScore: row.competitivenessScore,
      industryBenchmark: JSON.parse(row.industryBenchmark || '{}'),
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }

    return { success: true, analysis }
  } catch (error) {
    console.error('[Get Analysis Error]:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get analysis',
    }
  }
}

export async function listAnalysesByResume(resumeId: string, userId: string) {
  try {
    const result = await pool.query(
      `SELECT "id", "summary", "overallScore", "createdAt" FROM public."resumeAnalysis" 
       WHERE "resumeId" = $1 AND "userId" = $2 ORDER BY "createdAt" DESC`,
      [resumeId, userId]
    )

    return { success: true, analyses: result.rows }
  } catch (error) {
    console.error('[List Analyses Error]:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to list analyses',
    }
  }
}
