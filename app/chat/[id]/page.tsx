import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getConversations, getConversation } from '@/app/actions/chat'
import { ChatInterface } from '@/components/chat-interface'
import { ConversationList } from '@/components/conversation-list'

export default async function ChatConversationPage({ params }: { params: { id: string } }) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  const conversations = await getConversations()

  // Verify conversation exists and belongs to user
  try {
    await getConversation(params.id)
  } catch {
    redirect('/chat')
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-muted/30 flex flex-col">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold">HireNest AI</h1>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <ConversationList conversations={conversations} />
        </div>

        <div className="p-4 border-t">
          <form
            action={async () => {
              'use server'
              await auth.api.signOut({ headers: await headers() })
              redirect('/')
            }}
          >
            <button
              type="submit"
              className="w-full px-4 py-2 text-sm rounded-lg border hover:bg-muted transition"
            >
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Career AI Assistant</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Get personalized advice on resumes, interviews, and career development
              </p>
            </div>
          </div>
        </header>

        {/* Chat Content */}
        <ChatInterface conversationId={params.id} />
      </main>
    </div>
  )
}
