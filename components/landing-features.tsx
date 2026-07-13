'use client'

import { motion } from 'framer-motion'

const features = [
  {
    icon: '📊',
    title: 'Resume Analysis',
    description: 'Get instant AI-powered insights including ATS scoring, skill extraction, and professional summaries in seconds.',
  },
  {
    icon: '🎯',
    title: 'ATS Optimization',
    description: 'Understand exactly what recruiters see. Detailed scores with actionable recommendations to pass filters.',
  },
  {
    icon: '🧠',
    title: 'Skill Extraction',
    description: 'Advanced AI extracts technical skills, soft skills, and languages. Identify your strengths automatically.',
  },
  {
    icon: '🚀',
    title: 'Career Guidance',
    description: 'Chat with your personal AI advisor for resume tips, cover letters, interview prep, and career advice.',
  },
  {
    icon: '📈',
    title: 'Missing Skills',
    description: 'Discover what skills you need for your target role and get personalized learning recommendations.',
  },
  {
    icon: '🎤',
    title: 'Interview Prep',
    description: 'Generate role-specific interview questions and get AI feedback on your practice answers.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function LandingFeatures() {
  return (
    <section id="features" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Powerful Features for Career Success
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to stand out to recruiters and accelerate your career growth.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              {/* Card with glassmorphism */}
              <div className="relative h-full">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Card container */}
                <div className="relative h-full bg-gradient-to-br from-primary/10 via-accent/5 to-transparent border border-primary/20 group-hover:border-primary/40 rounded-xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300">
                  {/* Icon */}
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground/80 transition-colors">
                    {feature.description}
                  </p>

                  {/* Accent line */}
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full w-0 group-hover:w-full transition-all duration-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
