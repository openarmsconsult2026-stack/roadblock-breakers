import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import React from 'react'

interface HeroProps {
  onExploreClick?: () => void
  onDemoClick?: () => void
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onDemoClick,
}) => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const floatVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
      },
    },
  }

  const floatVariantsSlow = {
    animate: {
      y: [0, -15, 0],
      x: [0, 10, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
      },
    },
  }

  const rotateVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 20,
        repeat: Infinity,
      },
    },
  }

  // Stat items
  const stats = [
    { value: 'Free', label: 'First Lesson' },
    { value: 'Live', label: 'Expert-Led Sessions' },
    { value: '24/7', label: 'Community Access' },
    { value: '100%', label: 'Hands-On Projects' },
  ]

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#0A0A0F] pt-32 pb-20 md:pt-40 md:pb-24"
    >
      {/* Grid background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(90deg, transparent 24%, rgba(255, 107, 53, 0.1) 25%, rgba(255, 107, 53, 0.1) 26%, transparent 27%, transparent 74%, rgba(255, 107, 53, 0.1) 75%, rgba(255, 107, 53, 0.1) 76%, transparent 77%, transparent),
                             linear-gradient(0deg, transparent 24%, rgba(255, 107, 53, 0.1) 25%, rgba(255, 107, 53, 0.1) 26%, transparent 27%, transparent 74%, rgba(255, 107, 53, 0.1) 75%, rgba(255, 107, 53, 0.1) 76%, transparent 77%, transparent)`,
            backgroundSize: '60px 60px',
          }}
        ></div>
      </div>

      {/* Glowing orb background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl bg-gradient-to-r from-[#FF6B35]/30 to-[#00D4FF]/20 pointer-events-none"
      ></motion.div>

      {/* Floating geometric shapes */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute top-20 left-10 w-20 h-20 rounded-full border-2 border-[#FF6B35]/20 opacity-0 md:opacity-30 pointer-events-none"
      ></motion.div>

      <motion.div
        variants={floatVariantsSlow}
        animate="animate"
        className="absolute top-1/3 right-20 w-32 h-32 opacity-0 md:opacity-20 pointer-events-none"
        style={{
          clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
          background: 'linear-gradient(135deg, #00D4FF, #FF6B35)',
        }}
      ></motion.div>

      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute bottom-32 left-1/4 w-24 h-24 rounded-full border-2 border-[#00D4FF]/20 opacity-0 md:opacity-25 pointer-events-none"
      ></motion.div>

      <motion.div
        variants={rotateVariants}
        animate="animate"
        className="absolute bottom-1/4 right-1/4 w-16 h-16 opacity-0 md:opacity-15 pointer-events-none"
        style={{
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          background: '#FF6B35',
        }}
      ></motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Main headline */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 text-[#F0F0F5]">
              Stop Hitting Walls.
            </h1>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[#FF6B35] via-[#00D4FF] to-[#FF6B35] bg-clip-text text-transparent">
                Start Breaking Through.
              </span>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="max-w-3xl mx-auto text-lg md:text-xl text-[#8892A0] mb-12 leading-relaxed"
          >
            We teach real people how to master AI — no jargon, no gatekeeping.
            From ChatGPT basics to advanced prompt engineering, we turn AI
            roadblocks into stepping stones.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <button
              onClick={onExploreClick}
              className="px-8 py-4 rounded-lg font-semibold text-[#0A0A0F] bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] hover:shadow-2xl hover:shadow-[#FF6B35]/40 transition-all duration-300 text-base tracking-wide flex items-center justify-center gap-2 group"
            >
              Explore Programs
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </button>

            <button
              onClick={onDemoClick}
              className="px-8 py-4 rounded-lg font-semibold text-[#00D4FF] border-2 border-[#00D4FF] hover:bg-[#00D4FF]/10 transition-all duration-300 text-base tracking-wide flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              Watch Demo
            </button>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 py-8 border-t border-b border-[#1B2838] mt-12"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FF6B35] to-[#00D4FF] bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-[#8892A0]">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35] to-transparent opacity-30"
      ></motion.div>
    </section>
  )
}

export default Hero
