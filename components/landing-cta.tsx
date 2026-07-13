'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function LandingCTA() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/20 to-secondary/30 rounded-2xl blur-3xl opacity-50" />

          {/* Card */}
          <div className="relative bg-gradient-to-br from-primary/15 via-accent/10 to-background border border-primary/30 rounded-2xl p-8 sm:p-12 backdrop-blur-xl">
            <motion.div
              className="space-y-6 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Ready to Transform Your Career?
                </span>
              </h2>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Join thousands of professionals using HireNest to ace their interviews, optimize resumes, and land their dream jobs.
              </p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/sign-up"
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-all text-lg"
                  >
                    Start Your Free Journey
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/chat"
                    className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary/50 text-foreground font-semibold rounded-lg hover:bg-primary/10 hover:border-primary transition-all text-lg"
                  >
                    Chat with AI Advisor
                  </Link>
                </motion.div>
              </motion.div>

              <p className="text-sm text-muted-foreground pt-4">
                No credit card required. Free resume analysis included.
              </p>
            </motion.div>

            {/* Animated border */}
            <motion.div
              className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-primary/50 via-accent/50 to-secondary/50 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
