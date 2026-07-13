'use client'

import Link from 'next/link'
import { deleteResume } from '@/app/actions/resume'
import { formatFileSize } from '@/lib/document-parser'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

function formatDistanceToNow(date: Date): string {
  const now = new Date()
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`
  return date.toLocaleDateString()
}

export function ResumeList({ resumes }: { resumes: any[] }) {
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const router = useRouter()

  async function handleDelete(resumeId: string) {
    if (!confirm('Are you sure you want to delete this resume?')) return

    setDeletingId(resumeId)
    try {
      await deleteResume(resumeId)
      router.refresh()
    } catch (error) {
      console.error('[v0] Delete error:', error)
      alert('Failed to delete resume')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="grid gap-4">
      {resumes.map((resume) => (
        <div
          key={resume.id}
          className="p-6 bg-card border rounded-lg hover:border-primary transition flex justify-between items-start"
        >
          <div className="flex-1">
            <Link
              href={`/resume/${resume.id}`}
              className="text-lg font-semibold hover:text-primary transition"
            >
              {resume.fileName}
            </Link>
            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
              <p>Size: {formatFileSize(resume.fileSize)}</p>
              <p>
                Uploaded{' '}
                {formatDistanceToNow(new Date(resume.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>

          <div className="flex gap-2 ml-4">
            <Link
              href={`/resume/${resume.id}`}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-sm font-medium"
            >
              View Analysis
            </Link>
            <button
              onClick={() => handleDelete(resume.id)}
              disabled={deletingId === resume.id}
              className="px-4 py-2 border border-destructive text-destructive rounded-lg hover:bg-destructive/10 transition text-sm font-medium disabled:opacity-50"
            >
              {deletingId === resume.id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
