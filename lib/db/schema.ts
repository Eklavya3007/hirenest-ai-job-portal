import { pgTable, text, timestamp, boolean, integer } from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name'),
  email: text('email').notNull().unique(),
  emailVerified: timestamp('emailVerified'),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

// --- App tables ------------------------------------------------------------
// Add your app tables below. Always include a plain `userId` column so queries
// can be scoped per user — the security model depends on this column existing,
// not on a foreign key. Do NOT add a foreign key constraint
// (`.references(() => user.id, ...)`) unless the user explicitly asks for
// foreign keys or referential integrity; FK constraints make iterating on the
// schema harder.
//
// Example:
//
// import { serial } from "drizzle-orm/pg-core"
//
// export const todos = pgTable("todos", {
//   id: serial("id").primaryKey(),
//   userId: text("userId").notNull(),
//   title: text("title").notNull(),
//   completed: boolean("completed").notNull().default(false),
//   createdAt: timestamp("createdAt").notNull().defaultNow(),
// })
//
// If the user asks for foreign keys, add the reference back in:
//   userId: text("userId")
//     .notNull()
//     .references(() => user.id, { onDelete: "cascade" }),

export const resumes = pgTable('resumes', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  fileName: text('fileName').notNull(),
  blobUrl: text('blobUrl').notNull(),
  contentType: text('contentType').notNull(),
  fileSize: integer('fileSize').notNull(),
  extractedText: text('extractedText'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const resumeAnalysis = pgTable('resume_analysis', {
  id: text('id').primaryKey(),
  resumeId: text('resumeId').notNull(),
  userId: text('userId').notNull(),
  
  // Overall Scores
  atsScore: integer('atsScore'),
  overallScore: integer('overallScore'),
  impactScore: integer('impactScore'),
  formatScore: integer('formatScore'),
  
  // Detailed Analysis
  summary: text('summary'),
  keyHighlights: text('keyHighlights'), // JSON array of strings
  skills: text('skills'), // JSON array
  experience: text('experience'), // JSON array
  education: text('education'), // JSON array
  certifications: text('certifications'), // JSON array
  
  // ATS Optimization
  atsExplanation: text('atsExplanation'),
  keywords: text('keywords'), // JSON array of recommended keywords
  missingKeywords: text('missingKeywords'), // JSON array
  
  // Improvement Areas
  strengths: text('strengths'), // JSON array
  weaknesses: text('weaknesses'), // JSON array
  missingSkills: text('missingSkills'), // JSON array
  suggestedImprovements: text('suggestedImprovements'), // JSON array
  
  // Formatting & Structure
  formatIssues: text('formatIssues'), // JSON array
  actionableRecommendations: text('actionableRecommendations'), // JSON array
  
  // Industry Insights
  industryBenchmark: text('industryBenchmark'), // JSON object with metrics
  competitivenessScore: integer('competitivenessScore'),
  
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const aiConversations = pgTable('ai_conversations', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  title: text('title'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const aiMessages = pgTable('ai_messages', {
  id: text('id').primaryKey(),
  conversationId: text('conversationId').notNull(),
  userId: text('userId').notNull(),
  role: text('role').notNull(),
  content: text('content').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})
