'use client'

import { useState } from 'react'
import { uploadResume } from '@/app/actions/resume'
import { parseResume, validateResumeFile } from '@/lib/document-parser'
import { useRouter } from 'next/navigation'

export function ResumeUploader() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const router = useRouter()

  async function handleFile(file: File) {
    setError(null)

    // Validate file
    const validation = validateResumeFile(file)
    if (!validation.valid) {
      setError(validation.error || 'Invalid file')
      return
    }

    setIsLoading(true)

    try {
      // Parse resume text
      const extractedText = await parseResume(file)

      // Upload to server
      const formData = new FormData()
      formData.append('file', file)
      formData.append('extractedText', extractedText)

      const response = await uploadResume(formData)

      // Redirect to analyzer
      router.push(`/resume/${response.resumeId}`)
    } catch (err) {
      console.error('[v0] Upload error:', err)
      setError(err instanceof Error ? err.message : 'Failed to upload resume')
      setIsLoading(false)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0])
    }
  }

  function handleDrag(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg p-12 text-center transition ${
          dragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/20 bg-muted/30'
        } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <input
          type="file"
          onChange={handleChange}
          disabled={isLoading}
          accept=".pdf,.docx,.doc,.txt"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="space-y-4">
          <div className="text-4xl">📄</div>
          <div>
            <p className="text-lg font-semibold">
              {isLoading ? 'Processing...' : 'Upload your resume'}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Drag and drop or click to select (PDF, DOCX, or TXT)
            </p>
          </div>
        </div>
      </div>

      {error && <div className="mt-4 p-4 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}
    </div>
  )
}
