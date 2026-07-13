# HireNest - AI-Powered Career Platform

HireNest is a comprehensive AI-powered career platform built with Next.js 16, Neon PostgreSQL, Better Auth, Vercel AI SDK, and Vercel Blob. The application provides intelligent resume analysis, interview preparation, skill development, and personalized career guidance through an AI assistant.

## Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Backend**: Next.js Server Actions & API Routes
- **Database**: Neon PostgreSQL with Drizzle ORM
- **Authentication**: Better Auth (Email + Password)
- **AI**: Vercel AI SDK with OpenAI/Anthropic models via AI Gateway
- **File Storage**: Vercel Blob
- **Document Parsing**: PDF.js & Mammoth (PDF/DOCX)
- **Styling**: Tailwind CSS v4 + shadcn/ui

## Project Structure

```
/app
  /api
    /auth/[...all]          # Better Auth handler
    /chat                   # Streaming AI chat endpoint
  /chat                     # Chat interface pages
  /resume/[id]              # Resume analysis pages
  /dashboard                # User dashboard
  /sign-in, /sign-up        # Auth pages
  /actions                  # Server actions for data operations
/components
  /ui                       # shadcn/ui components (Button, Input, Card, etc.)
  /chat-interface.tsx       # Chat UI with streaming
  /resume-uploader.tsx      # Resume upload & parsing
  /resume-list.tsx          # Resume listing
  /resume-analyzer.tsx      # Analysis trigger
  /resume-analysis-display.tsx  # Results display
  /conversation-list.tsx    # Chat history sidebar
/lib
  /auth.ts                  # Better Auth configuration
  /auth-client.ts           # Client-side auth utilities
  /db/
    /index.ts               # Drizzle client
    /schema.ts              # Database schema (Better Auth + HireNest tables)
  /ai/
    /prompts.ts             # AI prompt templates
    /service.ts             # AI service functions
  /document-parser.ts       # PDF/DOCX parsing utilities
```

## Key Features Implemented

### 1. Authentication (Better Auth + Neon)
- Email/password registration and login
- Session management with secure cookies
- Protected routes for authenticated users
- CSRF protection and security headers

### 2. Resume Management
- Upload PDF, DOCX, or TXT resumes to Vercel Blob
- Extract text from documents automatically
- Store resume metadata in database
- Delete resumes with blob cleanup

### 3. AI-Powered Resume Analysis
- **ATS Scoring**: Evaluate resume compatibility (0-100 score)
- **Skill Extraction**: Identify technical, soft skills, languages
- **Resume Summary**: Generate professional 2-3 line summary
- **Missing Skills**: Recommend skills for target roles
- Parallel AI analysis for performance

### 4. Persistent AI Chat
- Create and manage chat conversations
- Streaming responses for real-time feedback
- Store conversation history in database
- Career advisor system prompt for guidance
- Full message persistence per user

### 5. Reusable AI Service Layer
All AI operations use the Vercel AI SDK with:
- **Streaming functions**: `streamChatResponse()`, `streamAnalysisResponse()`
- **Generation functions**: `analyzeResume()`, `scoreResumeATS()`, `extractSkills()`
- **Advanced functions**: `getMissingSkills()`, `generateCoverLetter()`, `generateInterviewQuestions()`
- Modular prompt templates for easy customization

## Database Schema

### Better Auth Tables (Auto-managed)
- `user` - User accounts (id, email, name, image, emailVerified)
- `session` - Active sessions (token, expiresAt, userId)
- `account` - OAuth/password accounts (encrypted password)
- `verification` - Email verification codes

### HireNest Tables
```sql
resumes
  - id (text PK)
  - userId (text) - Per-user scoping
  - fileName, blobUrl, contentType, fileSize
  - extractedText (full text for analysis)

resume_analysis
  - id (text PK)
  - resumeId, userId
  - skills, atsScore, atsExplanation, summary, missingSkills

ai_conversations
  - id (text PK)
  - userId
  - title, createdAt, updatedAt

ai_messages
  - id (text PK)
  - conversationId, userId
  - role ('user' | 'assistant')
  - content, createdAt
```

## Server Actions & API Routes

### Server Actions (app/actions/)
- **resume.ts**: `uploadResume()`, `analyzeResumeFile()`, `getResumes()`, `deleteResume()`
- **chat.ts**: `createConversation()`, `getConversations()`, `addMessage()`, `deleteConversation()`

All actions include:
- `getUserId()` authentication check
- Per-user data scoping (no RLS needed)
- `revalidatePath()` for ISR updates

### API Routes
- **POST /api/chat**: Stream chat responses with message history
- **GET /api/chat**: Retrieve conversation messages

## AI Features

### Prompt Templates (lib/ai/prompts.ts)
- Resume analysis with structured JSON responses
- ATS scoring with explanations
- Skill extraction (technical, soft, languages)
- Missing skills recommendations
- Resume summaries for LinkedIn
- Cover letter generation
- Interview question generation
- Interview answer evaluation
- Career roadmap planning
- Chat system prompt for advisor role

### AI Service Functions (lib/ai/service.ts)
All use Vercel AI Gateway (model: `openai/gpt-4o-mini`):
- **Non-streaming**: `analyzeResume()`, `scoreResumeATS()`, `extractSkills()`, etc. (JSON parsing)
- **Streaming**: `streamChatResponse()`, `streamAnalysisResponse()` (for real-time UI updates)
- Configurable temperature settings (0.2-0.7) per use case

## Document Processing

### Supported Formats
- PDF (via pdf.js-dist)
- DOCX (via mammoth)
- TXT (plain text)
- Max 10MB file size

### Parsing Flow
1. Client-side: Parse document with appropriate library
2. Upload to Vercel Blob
3. Store metadata in database
4. Extract text saved for AI analysis

## Security Implementation

### Authentication & Authorization
- Better Auth handles password hashing
- Secure session cookies with SameSite=None in dev
- `getUserId()` pattern for all server actions
- Manual data scoping (eq(table.userId, userId)) on every query

### Data Privacy
- Per-user data isolation via userId column
- No cross-user data leakage
- Blob files stored privately
- Session tokens validated on all routes

### Environment Variables Required
- `DATABASE_URL` (Neon) - Auto-provisioned by integration
- `BETTER_AUTH_SECRET` - User-provided (openssl rand -base64 32)
- `BETTER_AUTH_URL` (optional) - Auto-fallback through VERCEL_URL
- AI Gateway uses OIDC (no manual API key needed on Vercel)

## UI Components

### Pages
- **Landing** (/): Hero, features, CTA (public)
- **Sign In/Up** (/sign-in, /sign-up): Auth forms (public, redirect if authed)
- **Dashboard** (/dashboard): Resume list & uploader (protected)
- **Resume Analyzer** (/resume/[id]): Analysis display & next steps (protected)
- **Chat** (/chat, /chat/[id]): Persistent conversation UI (protected)

### Components
- `ResumeUploader`: Drag-drop upload with drag state feedback
- `ResumeList`: Formatted resume cards with delete
- `ResumeAnalyzer`: Triggers analysis with loading spinner
- `ResumeAnalysisDisplay`: ATS score bar, skills, recommendations
- `ChatInterface`: Message scroller, streaming display, input
- `ConversationList`: History sidebar with new chat button

### UI/UX Features
- Loading states with spinners
- Streaming response indicators (animated dots)
- Error handling with user-friendly messages
- Responsive design (mobile-first)
- Proper accessibility with semantic HTML
- Graceful degradation for JS failures

## Getting Started

### Setup
```bash
# Install dependencies
pnpm install

# Set environment variables in .env.local
# BETTER_AUTH_SECRET=<generate with: openssl rand -base64 32>
# DATABASE_URL=<provided by Neon integration>

# Run dev server
pnpm dev

# Visit http://localhost:3000
```

### First Time Flow
1. Visit landing page
2. Sign up with email/password
3. Verify email (check console in dev)
4. Access dashboard
5. Upload resume (PDF, DOCX, or TXT)
6. Get instant AI analysis
7. Chat with AI advisor in /chat

## Development Workflow

### Adding Features
1. **Database changes**: Use Neon MCP tool (`neon_run_sql`) for DDL
2. **Schema updates**: Edit `/lib/db/schema.ts` for Drizzle types
3. **API changes**: Add server actions in `/app/actions/` with `getUserId()` pattern
4. **AI features**: Add prompts in `/lib/ai/prompts.ts`, functions in `/lib/ai/service.ts`
5. **UI**: Create components in `/components/`, use shadcn/ui where possible

### Debugging
- Console logs use `[v0]` prefix for easy filtering
- Check `/user_read_only_context/v0_debug_logs.log` for runtime errors
- Better Auth logs include secret validation errors
- Neon queries show in terminal if using simple SQL

### Type Safety
- All data operations typed with TypeScript
- Drizzle provides column-level type inference
- Server actions have strict input/output types
- No any types in core logic

## Performance Optimizations

- Parallel AI analysis (Promise.all) for multiple operations
- ISR via `revalidatePath()` for cache invalidation
- Streaming responses for real-time chat
- Lazy loading of document parsers
- Optimized Tailwind build with v4

## Future Enhancements (MVP+ Features)

- **Cover letter generation** via streaming
- **Interview question generation** by role
- **Interview answer evaluation** with AI feedback
- **Career roadmap** with skill timeline
- **Job matching** based on extracted skills
- **Email notifications** for updates
- **Export features** (PDF resume, chat transcripts)
- **OAuth integration** (Google, GitHub)
- **Team collaboration** features

## Troubleshooting

### Build Errors
- Ensure all shadcn components are installed
- Check BETTER_AUTH_SECRET is set
- Verify Neon connection string

### Runtime Errors
- Check browser console for client-side errors
- Check terminal for server errors
- Verify AI Gateway can access models
- Test Blob upload permissions

### Chat Not Streaming
- Verify `streamText` import from `ai` package
- Check API route handler returns proper response
- Ensure conversation ID is valid

### Resume Upload Fails
- Check Blob integration is configured
- Verify file size < 10MB
- Ensure extractedText is populated before upload

## Resources

- Next.js: https://nextjs.org/docs
- AI SDK: https://ai-sdk.dev/docs
- Drizzle ORM: https://orm.drizzle.team/docs
- Better Auth: https://better-auth.com/docs
- shadcn/ui: https://ui.shadcn.com
- Tailwind CSS: https://tailwindcss.com/docs

## License

MIT - Built with v0
