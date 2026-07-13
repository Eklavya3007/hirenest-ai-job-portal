'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { resumes, resumeAnalysis } from '@/lib/db/schema'
import { and, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { put } from '@vercel/blob'
import { v4 as uuidv4 } from 'uuid'
import {
  analyzeResume,
  scoreResumeATS,
  extractSkills,
  generateResumeSummary,
} from '@/lib/ai/service'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function uploadResume(formData: FormData) {
  const userId = await getUserId()
  const file = formData.get('file') as File
  const extractedText = formData.get('extractedText') as string

  if (!file) throw new Error('No file provided')

  // Upload to Vercel Blob
  const blob = await put(file.name, file, {
    access: 'private',
  })

  // Save resume metadata to database
  const resumeId = uuidv4()
  await db.insert(resumes).values({
    id: resumeId,
    userId,
    fileName: file.name,
    blobUrl: blob.url,
    contentType: file.type,
    fileSize: file.size,
    extractedText,
  })

  revalidatePath('/dashboard')
  return { resumeId, blobUrl: blob.url }
}

export async function analyzeResumeFile(resumeId: string) {
  const userId = await getUserId()

  // Get resume from database
  const resumeRecord = await db
    .select()
    .from(resumes)
    .where(and(eq(resumes.id, resumeId), eq(resumes.userId, userId)))
    .limit(1)

  if (!resumeRecord.length) throw new Error('Resume not found')

  const resume = resumeRecord[0]
  const extractedText = resume.extractedText

  if (!extractedText) throw new Error('No text extracted from resume')

  try {
    // Run AI analysis in parallel
    const [analysis, atsScore, skillsData, summary] = await Promise.all([
      analyzeResume(extractedText),
      scoreResumeATS(extractedText),
      extractSkills(extractedText),
      generateResumeSummary(extractedText),
    ])

    const analysisId = uuidv4()
    const analysisData = {
      id: analysisId,
      resumeId,
      userId,
      skills: JSON.stringify(skillsData.technical_skills || []),
      atsScore: atsScore.score || 0,
      atsExplanation: atsScore.explanation || '',
      summary,
      missingSkills: JSON.stringify(analysis.key_achievements || []),
    }

    await db.insert(resumeAnalysis).values(analysisData)

    revalidatePath('/dashboard')
    return analysisData
  } catch (error) {
    console.error('[v0] Analysis error:', error)
    throw new Error('Failed to analyze resume')
  }
}

export async function getResumes() {
  const userId = await getUserId()

  return db
    .select()
    .from(resumes)
    .where(eq(resumes.userId, userId))
    .orderBy((t) => t.createdAt)
}

export async function getResumeAnalysis(resumeId: string) {
  const userId = await getUserId()

  const analysis = await db
    .select()
    .from(resumeAnalysis)
    .where(and(eq(resumeAnalysis.resumeId, resumeId), eq(resumeAnalysis.userId, userId)))
    .limit(1)

  if (!analysis.length) throw new Error('Analysis not found')
  return analysis[0]
}

export async function deleteResume(resumeId: string) {
  const userId = await getUserId()

  // Get the resume first to find blob URL
  const resumeRecord = await db
    .select()
    .from(resumes)
    .where(and(eq(resumes.id, resumeId), eq(resumes.userId, userId)))
    .limit(1)

  if (!resumeRecord.length) throw new Error('Resume not found')

  // Delete from Vercel Blob
  try {
    if (resumeRecord[0].blobUrl) {
      await fetch(resumeRecord[0].blobUrl, { method: 'DELETE' })
    }
  } catch (error) {
    console.error('[v0] Blob delete error:', error)
  }

  // Delete analysis first (foreign key)
  await db
    .delete(resumeAnalysis)
    .where(eq(resumeAnalysis.resumeId, resumeId))

  // Delete resume
  await db.delete(resumes).where(eq(resumes.id, resumeId))

  revalidatePath('/dashboard')
}
