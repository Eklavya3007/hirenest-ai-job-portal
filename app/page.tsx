'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Animated Background Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, 50, 100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)',
          }}
          animate={{
            x: [0, -100, 50, 0],
            y: [0, -50, -100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)',
          }}
          animate={{
            x: [0, 50, -100, 0],
            y: [0, 100, -50, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(0deg, transparent 24%, rgba(124, 58, 237, 0.05) 25%, rgba(124, 58, 237, 0.05) 26%, transparent 27%, transparent 74%, rgba(124, 58, 237, 0.05) 75%, rgba(124, 58, 237, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(124, 58, 237, 0.05) 25%, rgba(124, 58, 237, 0.05) 26%, transparent 27%, transparent 74%, rgba(124, 58, 237, 0.05) 75%, rgba(124, 58, 237, 0.05) 76%, transparent 77%, transparent)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <motion.nav
          className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 bg-background/40 backdrop-blur-xl"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <motion.div className="text-2xl font-bold bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
              HireNest
            </motion.div>
            <div className="flex gap-3">
              <Link
                href="/sign-in"
                className="px-4 py-2 text-foreground hover:text-primary transition-colors"
              >
                Sign In
              </Link>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/sign-up"
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/50"
                >
                  Get Started
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8 inline-block">
                <motion.span
                  className="px-3 py-1 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/30"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  AI-Powered Career Growth
                </motion.span>
              </div>

              <h1 className="text-6xl sm:text-7xl font-bold text-foreground mb-6 leading-tight">
                Your Career,{' '}
                <span className="bg-gradient-to-r from-primary via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Elevated by AI
                </span>
              </h1>

              <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-lg">
                Transform your career with AI-powered resume analysis, ATS optimization,
                skill extraction, and personalized interview preparation.
              </p>

              <div className="flex gap-4 flex-wrap">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/sign-up"
                    className="px-8 py-3 bg-gradient-to-r from-primary to-purple-500 text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all shadow-lg font-semibold inline-block"
                  >
                    Start Free Today
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="#features"
                    className="px-8 py-3 border border-primary/50 text-foreground rounded-lg hover:bg-primary/10 transition-all font-semibold"
                  >
                    See Features
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-primary/30 bg-primary/5 backdrop-blur">
                <Image
                  src="/ai-dashboard.png"
                  alt="AI Dashboard"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-cyan-400/10 pointer-events-none" />
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-cyan-400 rounded-2xl blur-3xl opacity-20 -z-10 animate-pulse" />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-foreground mb-4">Powerful Features</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to accelerate your career with AI-powered insights
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Resume Analysis',
                  description:
                    'Get instant AI-powered analysis including skill extraction and ATS scoring.',
                  icon: '📄',
                  delay: 0,
                },
                {
                  title: 'ATS Optimization',
                  description:
                    'Understand what recruiters see. Get actionable improvements to pass ATS filters.',
                  icon: '🎯',
                  delay: 0.1,
                },
                {
                  title: 'Interview Prep',
                  description:
                    'Generate role-specific interview questions and get AI feedback on answers.',
                  icon: '🎤',
                  delay: 0.2,
                },
                {
                  title: 'Skill Development',
                  description:
                    'Identify missing skills and get a personalized learning roadmap.',
                  icon: '📚',
                  delay: 0.3,
                },
                {
                  title: 'Career Guidance',
                  description:
                    'Chat with your AI advisor for resume tips, cover letters, and career advice.',
                  icon: '💼',
                  delay: 0.4,
                },
                {
                  title: 'Job Matching',
                  description:
                    'Get matched with jobs based on your extracted skills and preferences.',
                  icon: '🔍',
                  delay: 0.5,
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-primary/20 hover:border-primary/50 transition-all group hover:shadow-lg hover:shadow-primary/20"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: feature.delay }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-b from-primary/10 to-cyan-400/10 p-12 rounded-2xl border border-primary/30 backdrop-blur-sm text-center">
              <h2 className="text-4xl font-bold mb-4 text-foreground">
                Ready to transform your career?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                Join HireNest today and start optimizing your career journey with
                AI-powered insights and personalized guidance.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/sign-up"
                  className="px-8 py-3 bg-gradient-to-r from-primary to-purple-500 text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all shadow-lg font-semibold inline-block"
                >
                  Get Started for Free
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/30 bg-background/50 backdrop-blur py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground text-sm">
            <p>&copy; 2024 HireNest. Your AI-powered career companion.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
