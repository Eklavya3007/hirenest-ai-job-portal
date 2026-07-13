'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { aiConversations, aiMessages } from '@/lib/db/schema'
import { and, eq, desc } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { v4 as uuidv4 } from 'uuid'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function createConversation(title?: string) {
  const userId = await getUserId()
  const conversationId = uuidv4()

  await db.insert(aiConversations).values({
    id: conversationId,
    userId,
    title: title || 'New Conversation',
  })

  revalidatePath('/chat')
  return conversationId
}

export async function getConversations() {
  const userId = await getUserId()

  return db
    .select()
    .from(aiConversations)
    .where(eq(aiConversations.userId, userId))
    .orderBy(desc(aiConversations.updatedAt))
}

export async function getConversation(conversationId: string) {
  const userId = await getUserId()

  const conversation = await db
    .select()
    .from(aiConversations)
    .where(
      and(
        eq(aiConversations.id, conversationId),
        eq(aiConversations.userId, userId)
      )
    )
    .limit(1)

  if (!conversation.length) throw new Error('Conversation not found')
  return conversation[0]
}

export async function getConversationMessages(conversationId: string) {
  const userId = await getUserId()

  // Verify conversation belongs to user
  const conversation = await getConversation(conversationId)
  if (conversation.userId !== userId) throw new Error('Unauthorized')

  return db
    .select()
    .from(aiMessages)
    .where(eq(aiMessages.conversationId, conversationId))
    .orderBy(aiMessages.createdAt)
}

export async function addMessage(
  conversationId: string,
  role: 'user' | 'assistant',
  content: string
) {
  const userId = await getUserId()

  // Verify conversation belongs to user
  await getConversation(conversationId)

  const messageId = uuidv4()
  await db.insert(aiMessages).values({
    id: messageId,
    conversationId,
    userId,
    role,
    content,
  })

  // Update conversation timestamp
  await db
    .update(aiConversations)
    .set({ updatedAt: new Date() })
    .where(eq(aiConversations.id, conversationId))

  revalidatePath(`/chat/${conversationId}`)
  return messageId
}

export async function updateConversationTitle(conversationId: string, title: string) {
  const userId = await getUserId()

  // Verify conversation belongs to user
  await getConversation(conversationId)

  await db
    .update(aiConversations)
    .set({ title, updatedAt: new Date() })
    .where(eq(aiConversations.id, conversationId))

  revalidatePath('/chat')
}

export async function deleteConversation(conversationId: string) {
  const userId = await getUserId()

  // Verify conversation belongs to user
  await getConversation(conversationId)

  // Delete messages first
  await db.delete(aiMessages).where(eq(aiMessages.conversationId, conversationId))

  // Delete conversation
  await db.delete(aiConversations).where(eq(aiConversations.id, conversationId))

  revalidatePath('/chat')
}
