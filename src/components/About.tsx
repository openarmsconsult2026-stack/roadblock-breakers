import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Lightbulb, Users } from 'lucide-react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
    hover: {
      scale: 1.02,
      borderColor: 'rgba(255, 107, 53, 0.3)',
      transition: { duration: 0.3 },
    },
  }

  const features = [
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade infrastructure with enterprise-level support for your AI journey.',
    },
    {
      icon: Lightbulb,
      title: 'Practical Insights',
      description: 'Real-world strategies and frameworks you can implement immediately in your work.',
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Access to a thriving community of AI practitioners and dedicated instructor support.',
    },
  ]

  const problemsSolutions = [
    {
      problem: 'AI tools feel overwhelming and confusing',
      solution: 'Structured, step-by-step guidance from basics to mastery',
    },
    {
      problem: 'Generic prompts produce mediocre results',
      solution: 'Advanced techniques to craft powerful, effective prompts',
    },
    {
      problem: 'Integration with existing workflows is unclear',
      solution: 'Proven patterns for seamless AI-powered automation',
    },
    {
      problem: 'Fear of making expensive mistakes',
      solution: 'Industry best practices and security considerations included',
    },
  ]

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 px-6 sm:px-8 lg:px-16 bg-rb-dark overflow-hidden"
    >
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-rb-purple/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-rb-electric/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl font-bold mb-6">
            Why{' '}
            <span className="gradient-text">Roadblock Breakers?</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-rb-gray text-lg sm:text-xl max-w-3xl mx-auto"
          >
            We solve the biggest challenge facing professionals today: turning AI tools into actual business value.
          </motion.p>
        </motion.div>

        {/* Feature cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
                className="group relative p-8 rounded-2xl bg-rb-slate/30 backdrop-blur border border-white/5 hover:border-rb-orange/30 transition-all duration-300 cursor-default"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rb-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-rb-orange/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-rb-orange/20 transition-colors">
                    <Icon className="w-6 h-6 text-rb-orange" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-rb-white">
                    {feature.title}
                  </h3>
                  <p className="text-rb-gray text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Problem/Solution columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Problems column */}
          <div>
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold mb-8 text-rb-white"
            >
              Common Challenges
            </motion.h3>
            <div className="space-y-4">
              {problemsSolutions.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-4 rounded-xl bg-rb-slate/20 border border-white/5 hover:border-white/10 transition-all duration-300"
                >
                  <p className="text-rb-white flex items-start gap-3">
                    <span className="text-rb-orange font-bold mt-0.5">✕</span>
                    <span>{item.problem}</span>
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Solutions column */}
          <div>
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold mb-8 text-rb-white"
            >
              Our Solutions
            </motion.h3>
            <div className="space-y-4">
              {problemsSolutions.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-4 rounded-xl bg-rb-slate/20 border border-white/5 hover:border-rb-green/30 transition-all duration-300"
                >
                  <p className="text-rb-white flex items-start gap-3">
                    <span className="text-rb-green font-bold mt-0.5">✓</span>
                    <span>{item.solution}</span>
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
