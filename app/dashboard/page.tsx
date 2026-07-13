import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getResumes } from '@/app/actions/resume'
import { ResumeUploader } from '@/components/resume-uploader'
import { ResumeList } from '@/components/resume-list'

export default async function Dashboard() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  const resumes = await getResumes()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-primary">HireNest</h1>
            <nav className="hidden md:flex gap-6">
              <Link href="/dashboard" className="text-foreground font-semibold hover:text-primary">
                Dashboard
              </Link>
              <Link href="/chat" className="text-muted-foreground hover:text-foreground">
                AI Chat
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{session.user.email}</span>
            <form
              action={async () => {
                'use server'
                await auth.api.signOut({ headers: await headers() })
                redirect('/')
              }}
            >
              <button
                type="submit"
                className="px-4 py-2 text-sm rounded-lg border hover:bg-muted transition"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Upload Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Upload Resume</h2>
          <ResumeUploader />
        </div>

        {/* Resumes List */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Your Resumes</h2>
          {resumes.length === 0 ? (
            <div className="text-center py-12 bg-muted rounded-lg">
              <p className="text-muted-foreground mb-4">No resumes uploaded yet</p>
              <p className="text-sm text-muted-foreground">Upload your first resume to get started with AI analysis</p>
            </div>
          ) : (
            <ResumeList resumes={resumes} />
          )}
        </div>
      </main>
    </div>
  )
}
