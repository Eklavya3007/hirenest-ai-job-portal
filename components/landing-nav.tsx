'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function LandingNav() {
  return (
    <motion.nav
      className="sticky top-0 z-50 border-b border-border/20 bg-background/50 backdrop-blur-xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <motion.div
          className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent"
          whileHover={{ scale: 1.05 }}
        >
          HireNest
        </motion.div>

        <div className="flex gap-2 sm:gap-3">
          <Link
            href="/sign-in"
            className="px-4 py-2 text-foreground/80 hover:text-foreground transition-colors font-medium"
          >
            Sign In
          </Link>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/sign-up"
              className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all"
            >
              Start Free
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  )
}
