import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { pool } from '@/lib/db'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() })

    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get resume from database
    const result = await pool.query(
      `SELECT "id", "extractedText", "fileName", "userId" FROM public."resumes" 
       WHERE "id" = $1 AND "userId" = $2`,
      [params.id, session.user.id]
    )

    if (result.rows.length === 0) {
      return Response.json({ error: 'Resume not found' }, { status: 404 })
    }

    const resume = result.rows[0]

    return Response.json({
      id: resume.id,
      text: resume.extractedText || '',
      fileName: resume.fileName,
      userId: resume.userId,
    })
  } catch (error) {
    console.error('[API Resume Error]:', error)
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
