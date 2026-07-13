'use client'

import { useState, useEffect, useRef } from 'react'
import { getConversationMessages, addMessage } from '@/app/actions/chat'
import { useRouter } from 'next/navigation'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: Date
}

export function ChatInterface({ conversationId }: { conversationId: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isStreamingOpen, setIsStreamingOpen] = useState(false)
  const [streamContent, setStreamContent] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Load messages on mount
  useEffect(() => {
    async function loadMessages() {
      try {
        const msgs = await getConversationMessages(conversationId)
        setMessages(msgs.map((m: any) => ({ ...m, createdAt: new Date(m.createdAt) })))
      } catch (error) {
        console.error('[v0] Load messages error:', error)
      }
    }

    loadMessages()
  }, [conversationId])

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamContent])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input
    setInput('')
    setIsLoading(true)
    setStreamContent('')

    try {
      // Save user message
      await addMessage(conversationId, 'user', userMessage)

      // Add user message to UI
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'user',
          content: userMessage,
          createdAt: new Date(),
        },
      ])

      // Stream AI response
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId, message: userMessage }),
      })

      if (!response.ok) throw new Error('Failed to get response')

      let fullResponse = ''
      setIsStreamingOpen(true)

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No response body')

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = new TextDecoder().decode(value)
        fullResponse += chunk
        setStreamContent(fullResponse)
      }

      // Save AI message
      await addMessage(conversationId, 'assistant', fullResponse)

      // Add AI message to UI
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'assistant',
          content: fullResponse,
          createdAt: new Date(),
        },
      ])

      setStreamContent('')
      setIsStreamingOpen(false)
      router.refresh()
    } catch (error) {
      console.error('[v0] Chat error:', error)
      setIsLoading(false)
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Messages */}
      <div className="flex-1 overflow-auto p-8 space-y-6">
        {messages.length === 0 && !streamContent && (
          <div className="flex items-center justify-center h-full text-center">
            <div className="space-y-4">
              <div className="text-6xl">💼</div>
              <h3 className="text-2xl font-bold">Welcome to HireNest AI</h3>
              <p className="text-muted-foreground max-w-md">
                Ask me about resume optimization, interview preparation, skill development, or career guidance.
              </p>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-md lg:max-w-2xl rounded-lg p-4 ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
              <p
                className={`text-xs mt-2 ${
                  msg.role === 'user'
                    ? 'text-primary-foreground/70'
                    : 'text-muted-foreground'
                }`}
              >
                {msg.createdAt.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}

        {isStreamingOpen && streamContent && (
          <div className="flex justify-start">
            <div className="max-w-md lg:max-w-2xl rounded-lg p-4 bg-muted text-foreground">
              <p className="whitespace-pre-wrap">{streamContent}</p>
              <div className="flex gap-1 mt-2">
                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t p-6 bg-card">
        <form onSubmit={handleSubmit} className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ask about resumes, interviews, skills, or career advice..."
            className="flex-1 px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium disabled:opacity-50"
          >
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  )
}
