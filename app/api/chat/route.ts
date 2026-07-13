import { streamText } from 'ai'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { aiMessages } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { SYSTEM_PROMPT } from '@/lib/ai/prompts'
import { v4 as uuidv4 } from 'uuid'
import { google } from '@ai-sdk/google'

const model = google('gemini-2.5-flash-lite')

export async function POST(req: Request) {
  try {
    // Authenticate
    const headersList = await headers()
    const session = await auth.api.getSession({ headers: headersList })
    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { conversationId, message } = await req.json()

    if (!conversationId || !message) {
      return new Response('Missing conversationId or message', { status: 400 })
    }

    // Get conversation history
    const history = await db
      .select()
      .from(aiMessages)
      .where(eq(aiMessages.conversationId, conversationId))

    // Verify conversation belongs to user
    if (history.length > 0 && history[0].userId !== session.user.id) {
      return new Response('Unauthorized', { status: 401 })
    }

    // Format messages for AI
    const messages = history.map((msg) => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    }))

    messages.push({
      role: 'user',
      content: message,
    })

    // Stream response
    const result = streamText({
      model,
      system: SYSTEM_PROMPT,
      messages,
      temperature: 0.6,
    })

    // Save user message
    const userMessageId = uuidv4()
    await db.insert(aiMessages).values({
      id: userMessageId,
      conversationId,
      userId: session.user.id,
      role: 'user',
      content: message,
    })

    return (await result).toTextStreamResponse()
  } catch (error) {
    console.error('[v0] Chat error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}

export async function GET(req: Request) {
  try {
    // Authenticate
    const headersList = await headers()
    const session = await auth.api.getSession({ headers: headersList })
    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const conversationId = searchParams.get('conversationId')

    if (!conversationId) {
      return new Response('Missing conversationId', { status: 400 })
    }

    // Get messages
    const messages = await db
      .select()
      .from(aiMessages)
      .where(eq(aiMessages.conversationId, conversationId))

    // Verify authorization
    if (messages.length > 0 && messages[0].userId !== session.user.id) {
      return new Response('Unauthorized', { status: 401 })
    }

    return Response.json(messages)
  } catch (error) {
    console.error('[v0] Chat GET error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
