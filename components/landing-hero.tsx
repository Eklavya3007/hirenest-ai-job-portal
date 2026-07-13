'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

export function LandingHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-12 lg:pt-24">
      <motion.div
        className="max-w-7xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div className="space-y-8" variants={containerVariants}>
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-full backdrop-blur-sm">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-sm font-medium text-foreground/80">AI-Powered Career Platform</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-foreground">Your Career,</span>
                <br />
                <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  Elevated by AI
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              Transform your career with advanced AI analysis. Get instant resume feedback, extract skills with precision, optimize for recruiters, and prepare for interviews with personalized guidance.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/sign-up"
                  className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all"
                >
                  Start Free Today
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="#features"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary/50 text-foreground font-semibold rounded-lg hover:bg-primary/10 hover:border-primary transition-all"
                >
                  Explore Features
                </Link>
              </motion.div>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={itemVariants} className="pt-8">
              <p className="text-sm text-muted-foreground mb-3">Trusted by professionals</p>
              <div className="flex gap-4 text-sm text-foreground/60">
                <span>✓ 10K+ Users</span>
                <span>✓ AI-Powered</span>
                <span>✓ Free to Start</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Dashboard illustration */}
          <motion.div
            variants={itemVariants}
            className="relative hidden lg:block"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl" />

              {/* Card container */}
              <motion.div
                className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-background border border-primary/30 rounded-2xl overflow-hidden backdrop-blur-xl shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Image
                  src="/ai-dashboard.png"
                  alt="AI Dashboard"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />

                {/* Glowing border animation */}
                <div className="absolute inset-0 border border-gradient-to-r from-primary/50 via-accent/50 to-secondary/50 rounded-2xl pointer-events-none" />
              </motion.div>

              {/* Floating elements */}
              <motion.div
                className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-secondary/20 to-transparent rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
