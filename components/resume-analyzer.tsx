'use client'

import { useState, useEffect } from 'react'
import { analyzeResumeAction } from '@/app/actions/analyze-resume'
import { useRouter } from 'next/navigation'

export function ResumeAnalyzer({ resumeId }: { resumeId: string }) {
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    async function analyze() {
      try {
        // Get the resume content from database via API
        const resumeResponse = await fetch(`/api/resume/${resumeId}`)
        if (!resumeResponse.ok) {
          throw new Error('Failed to fetch resume')
        }
        const { text, userId } = await resumeResponse.json()

        if (!text) {
          throw new Error('No text extracted from resume')
        }

        // Analyze with expert analyzer
        const result = await analyzeResumeAction(resumeId, userId, text)
        if (!result.success) {
          throw new Error(result.error || 'Analysis failed')
        }

        // Refresh page to show results
        setTimeout(() => {
          router.refresh()
        }, 1000)
      } catch (err) {
        console.error('[v0] Analysis error:', err)
        setError(err instanceof Error ? err.message : 'Analysis failed')
        setIsAnalyzing(false)
      }
    }

    analyze()
  }, [resumeId, router])

  if (error) {
    return (
      <div className="p-4 bg-destructive/10 text-destructive rounded-lg">
        <p>{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
      <p className="text-center text-muted-foreground">
        Analyzing your resume with AI. This may take a moment...
      </p>
    </div>
  )
}
