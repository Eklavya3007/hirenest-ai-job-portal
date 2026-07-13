import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getAnalysisById, listAnalysesByResume } from '@/app/actions/analyze-resume'
import { ResumeAnalyzer } from '@/components/resume-analyzer'
import { ResumeAnalysisPremium } from '@/components/resume-analysis-premium'

export default async function ResumePage({ params }: { params: { id: string } }) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  let analysis = null
  let error = null
  let analysisId = null

  try {
    // Try to get the latest analysis for this resume (resume id, not analysis id)
    const result = await listAnalysesByResume(params.id, session.user.id)
    if (result.success && result.analyses.length > 0) {
      // Get the latest analysis
      const latestAnalysisId = result.analyses[0].id
      const analysisResult = await getAnalysisById(latestAnalysisId, session.user.id)
      if (analysisResult.success) {
        analysis = analysisResult.analysis
        analysisId = latestAnalysisId
      } else {
        error = analysisResult.error
      }
    } else {
      // No analysis found yet, will show analyzer
      error = null
    }
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load analysis'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
              ← Back
            </Link>
            <h1 className="text-2xl font-bold">Resume Analysis</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {analysis ? (
          <div className="grid grid-cols-1 gap-8">
            {/* Premium Analysis Results */}
            <div className="w-full">
              <ResumeAnalysisPremium analysis={analysis} />
            </div>

            {/* Sidebar Actions */}
            <div className="grid md:grid-cols-3 gap-4">
              <Link
                href={`/chat?resume=${params.id}`}
                className="p-4 bg-gradient-to-r from-primary to-purple-500 text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition text-center font-medium"
              >
                💬 Chat with AI Coach
              </Link>
              <Link
                href={`/resume/${params.id}/cover-letter`}
                className="p-4 border border-primary text-primary rounded-lg hover:bg-primary/10 transition text-center font-medium"
              >
                📝 Generate Cover Letter
              </Link>
              <Link
                href={`/resume/${params.id}/interview`}
                className="p-4 border border-primary/50 text-foreground rounded-lg hover:bg-muted transition text-center font-medium"
              >
                🎤 Interview Prep
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            {error ? (
              <>
                <p className="text-destructive mb-4">{error}</p>
                <Link href="/dashboard" className="text-primary hover:underline">
                  Return to Dashboard
                </Link>
              </>
            ) : (
              <>
                <p className="text-muted-foreground mb-4">Analyzing your resume with expert insights...</p>
                <ResumeAnalyzer resumeId={params.id} />
              </>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
