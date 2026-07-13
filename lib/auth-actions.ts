'use server'

import { pool } from '@/lib/db'
import { v4 as uuidv4 } from 'uuid'
import * as crypto from 'crypto'

export async function signUpUser(email: string, password: string, name: string) {
  try {
    const client = await pool.connect()
    try {
      const userId = uuidv4()
      const hashedPassword = crypto.createHash('sha256').update(password).digest('hex')
      const now = new Date()

      // Insert user with proper quoting
      const userResult = await client.query({
        text: `INSERT INTO public.user ("id", "email", "name", "createdAt", "updatedAt") 
               VALUES ($1, $2, $3, $4, $5) RETURNING "id"`,
        values: [userId, email, name, now, now],
      })

      if (!userResult.rows[0]) throw new Error('Failed to create user')

      // Insert account with password
      await client.query({
        text: `INSERT INTO public.account ("id", "accountId", "providerId", "userId", "password", "createdAt", "updatedAt") 
               VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        values: [uuidv4(), userId, 'credential', userId, hashedPassword, now, now],
      })

      // Create session
      const token = uuidv4()
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

      await client.query({
        text: `INSERT INTO public.session ("id", "userId", "expiresAt", "token", "createdAt", "updatedAt") 
               VALUES ($1, $2, $3, $4, $5, $6)`,
        values: [uuidv4(), userId, expiresAt, token, now, now],
      })

      return { success: true, userId, token }
    } finally {
      client.release()
    }
  } catch (error: any) {
    console.error('Sign up error:', error.message)
    if (error.message.includes('duplicate key')) {
      return { success: false, error: 'Email already exists' }
    }
    return { success: false, error: error.message || 'Failed to create account' }
  }
}

export async function signInUser(email: string, password: string) {
  try {
    const client = await pool.connect()
    try {
      const hashedPassword = crypto.createHash('sha256').update(password).digest('hex')

      // Find user and account
      const result = await client.query({
        text: `SELECT u."id", u."email", u."name", a."password" 
               FROM public.user u 
               LEFT JOIN public.account a ON u."id" = a."userId" AND a."providerId" = $1
               WHERE u."email" = $2`,
        values: ['credential', email],
      })

      if (!result.rows[0]) {
        return { success: false, error: 'Invalid email or password' }
      }

      const user = result.rows[0]
      if (user.password !== hashedPassword) {
        return { success: false, error: 'Invalid email or password' }
      }

      // Create session
      const token = uuidv4()
      const now = new Date()
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

      await client.query({
        text: `INSERT INTO public.session ("id", "userId", "expiresAt", "token", "createdAt", "updatedAt") 
               VALUES ($1, $2, $3, $4, $5, $6)`,
        values: [uuidv4(), user.id, expiresAt, token, now, now],
      })

      return { success: true, userId: user.id, token }
    } finally {
      client.release()
    }
  } catch (error: any) {
    console.error('Sign in error:', error.message)
    return { success: false, error: 'Sign in failed' }
  }
}
