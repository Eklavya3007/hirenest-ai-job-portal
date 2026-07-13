'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signUpUser, signInUser } from '@/lib/auth-actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isSignUp = mode === 'sign-up'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const result = isSignUp
        ? await signUpUser(email, password, name)
        : await signInUser(email, password)

      if (!result.success) {
        setError(result.error ?? 'Something went wrong')
        setLoading(false)
        return
      }

      if (result.token) {
        localStorage.setItem('auth_token', result.token)
      }

      // Use window.location for client-side navigation
      setTimeout(() => {
        window.location.href = '/'
      }, 500)
    } catch (err: any) {
      setError(err.message ?? 'Something went wrong')
      setLoading(false)
    }
  }

  return (
    <div className="w-full">
      {/* Premium Card with Glassmorphism */}
      <Card className="w-full p-8 bg-card/50 backdrop-blur-md border border-primary/30 shadow-2xl shadow-primary/10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {isSignUp ? 'Start Your Journey' : 'Welcome Back'}
          </h1>
          <p className="text-base text-muted-foreground">
            {isSignUp
              ? 'Create your account and unlock AI-powered career insights'
              : 'Sign in to access your resume analysis and career tools'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {isSignUp && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="name" className="text-sm font-semibold text-foreground">
                Full Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
                autoComplete="name"
                className="bg-input/50 border-primary/30 focus:border-primary/60 transition-colors"
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="text-sm font-semibold text-foreground">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
              className="bg-input/50 border-primary/30 focus:border-primary/60 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password" className="text-sm font-semibold text-foreground">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              className="bg-input/50 border-primary/30 focus:border-primary/60 transition-colors"
            />
            {isSignUp && (
              <p className="text-xs text-muted-foreground mt-1">
                Must be at least 8 characters
              </p>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30">
              <p className="text-sm text-destructive font-medium" role="alert">
                {error}
              </p>
            </div>
          )}

          {/* Primary CTA Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-gradient-to-r from-primary to-purple-500 hover:shadow-lg hover:shadow-primary/50 text-primary-foreground font-semibold transition-all mt-2"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="inline-block animate-spin">⚡</span>
                Please wait...
              </span>
            ) : isSignUp ? (
              'Create Account'
            ) : (
              'Sign In'
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          <span className="text-xs text-muted-foreground">OR</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        {/* Toggle Link */}
        <p className="text-sm text-muted-foreground text-center">
          {isSignUp ? (
            <>
              Already have an account?{' '}
              <Link
                href="/sign-in"
                className="text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                Sign in here
              </Link>
            </>
          ) : (
            <>
              New to HireNest?{' '}
              <Link
                href="/sign-up"
                className="text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                Create free account
              </Link>
            </>
          )}
        </p>

        {/* Features Highlight */}
        <div className="mt-8 pt-6 border-t border-border/30">
          <p className="text-xs text-muted-foreground mb-3 font-semibold">
            What you get:
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-xs text-muted-foreground flex items-start gap-2">
              <span className="text-primary">✓</span>
              <span>AI Resume Analysis</span>
            </div>
            <div className="text-xs text-muted-foreground flex items-start gap-2">
              <span className="text-primary">✓</span>
              <span>ATS Scoring</span>
            </div>
            <div className="text-xs text-muted-foreground flex items-start gap-2">
              <span className="text-primary">✓</span>
              <span>Interview Prep</span>
            </div>
            <div className="text-xs text-muted-foreground flex items-start gap-2">
              <span className="text-primary">✓</span>
              <span>Career Guidance</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Back to Home Link */}
      <div className="mt-6 text-center">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  )
}
