// Document parsing utilities for PDF and DOCX files

export async function parseResume(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer()

  if (file.type === 'application/pdf') {
    return parsePDF(arrayBuffer)
  } else if (
    file.type ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    file.type === 'application/msword'
  ) {
    return parseDOCX(arrayBuffer)
  } else if (file.type === 'text/plain') {
    return new TextDecoder().decode(arrayBuffer)
  }

  throw new Error(`Unsupported file type: ${file.type}`)
}

async function parsePDF(arrayBuffer: ArrayBuffer): Promise<string> {
  // Import PDF parsing library dynamically to avoid bloating bundle
  try {
    const pdfjsLib = await import('pdfjs-dist')
    const pdf = await pdfjsLib.getDocument(arrayBuffer).promise

    let text = ''
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const textContent = await page.getTextContent()
      text += textContent.items
        .map((item: any) => item.str)
        .join(' ')
      text += '\n'
    }

    return text
  } catch (error) {
    console.error('[v0] PDF parsing error:', error)
    throw new Error('Failed to parse PDF. Please ensure pdfjs-dist is installed.')
  }
}

async function parseDOCX(arrayBuffer: ArrayBuffer): Promise<string> {
  // Import DOCX parsing library dynamically
  try {
    const mammoth = await import('mammoth')
    const result = await mammoth.extractRawText({ arrayBuffer })
    return result.value
  } catch (error) {
    console.error('[v0] DOCX parsing error:', error)
    throw new Error('Failed to parse DOCX. Please ensure mammoth is installed.')
  }
}

export function validateResumeFile(file: File): { valid: boolean; error?: string } {
  const validTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'text/plain',
  ]

  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Only PDF, DOCX, and TXT files are supported',
    }
  }

  const maxSize = 10 * 1024 * 1024 // 10MB
  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'File size must be less than 10MB',
    }
  }

  return { valid: true }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

export function extractFileName(path: string): string {
  return path.split('/').pop() || 'resume'
}
