'use client'

import { createConversation, deleteConversation } from '@/app/actions/chat'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function ConversationList({ conversations }: { conversations: any[] }) {
  const [creatingNew, setCreatingNew] = useState(false)
  const router = useRouter()

  async function handleNewChat() {
    setCreatingNew(true)
    try {
      const id = await createConversation()
      router.push(`/chat/${id}`)
    } catch (error) {
      console.error('[v0] Create conversation error:', error)
    } finally {
      setCreatingNew(false)
    }
  }

  async function handleDelete(id: string, e: React.MouseEvent) {
    e.preventDefault()
    if (!confirm('Delete this conversation?')) return

    try {
      await deleteConversation(id)
      router.refresh()
    } catch (error) {
      console.error('[v0] Delete error:', error)
    }
  }

  return (
    <div className="space-y-3">
      <button
        onClick={handleNewChat}
        disabled={creatingNew}
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-sm font-medium disabled:opacity-50"
      >
        {creatingNew ? 'Creating...' : '+ New Chat'}
      </button>

      <div className="space-y-2">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className="group relative"
          >
            <Link
              href={`/chat/${conv.id}`}
              className="block p-3 rounded-lg hover:bg-muted transition truncate text-sm font-medium"
            >
              {conv.title || 'Untitled Chat'}
            </Link>
            <button
              onClick={(e) => handleDelete(conv.id, e)}
              className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/10 text-destructive rounded transition text-xs"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
