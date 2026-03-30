import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BookOpen, Code, Rocket, Check } from 'lucide-react'

export default function Programs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
    hover: {
      scale: 1.03,
      transition: { duration: 0.3 },
    },
  }

  const programs = [
    {
      title: 'AI Foundations',
      description: 'For beginners',
      duration: '6 weeks',
      price: '$297',
      regularPrice: '$497',
      icon: BookOpen,
      features: [
        'ChatGPT, Claude, and Gemini fundamentals',
        'Understanding AI capabilities and limitations',
        'Ethical AI considerations',
        'Building your first AI-powered workflow',
        'Hands-on practice with real-world scenarios',
      ],
      badge: null,
      isPopular: false,
    },
    {
      title: 'Prompt Engineering Mastery',
      description: 'Advanced prompting techniques',
      duration: '8 weeks',
      price: '$597',
      regularPrice: '$997',
      icon: Code,
      features: [
        'Chain-of-thought prompting strategies',
        'System prompts and context optimization',
        'Advanced reasoning techniques',
        'Building custom AI applications',
        'Performance optimization and testing',
      ],
      badge: 'MOST POPULAR',
      isPopular: true,
    },
    {
      title: 'AI Business Integration',
      description: 'Automate and scale',
      duration: '12 weeks',
      price: '$1,197',
      regularPrice: '$1,997',
      icon: Rocket,
      features: [
        'Automating business workflows end-to-end',
        'Building AI-powered tools and applications',
        'Integration with existing systems',
        'ROI measurement and optimization',
        'Building a sustainable AI strategy',
      ],
      badge: null,
      isPopular: false,
    },
  ]

  return (
    <section
      id="programs"
      ref={ref}
      className="relative py-24 px-6 sm:px-8 lg:px-16 bg-rb-dark overflow-hidden"
    >
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-rb-electric/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-rb-purple/5 rounded-full blur-3xl" />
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
            <span className="gradient-text">Programs</span> Built for You
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-rb-gray text-lg sm:text-xl max-w-3xl mx-auto"
          >
            Choose the program that matches your goals and experience level
          </motion.p>
        </motion.div>

        {/* Programs grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-8 lg:gap-6"
        >
          {programs.map((program, index) => {
            const Icon = program.icon

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={program.isPopular ? 'hover' : undefined}
                className={`relative rounded-2xl backdrop-blur border transition-all duration-300 overflow-hidden ${
                  program.isPopular
                    ? 'md:scale-105 bg-rb-slate/40 border-rb-orange/30 shadow-2xl shadow-rb-orange/20'
                    : 'bg-rb-slate/30 border-white/5 hover:border-white/10 hover:scale-100'
                }`}
              >
                {/* Popular badge */}
                {program.badge && (
                  <motion.div
                    initial={{ y: -100 }}
                    animate={isInView ? { y: 0 } : { y: -100 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    <div className="bg-gradient-to-r from-rb-orange to-rb-orange-light text-rb-dark px-4 py-1 rounded-full text-sm font-bold whitespace-nowrap">
                      {program.badge}
                    </div>
                  </motion.div>
                )}

                {/* Glow effect for popular card */}
                {program.isPopular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-rb-orange/10 via-transparent to-transparent pointer-events-none" />
                )}

                <div className="relative p-8 h-full flex flex-col">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-rb-orange/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-rb-orange/20 transition-colors">
                    <Icon className="w-7 h-7 text-rb-orange" />
                  </div>

                  {/* Title and description */}
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-rb-white mb-1">
                      {program.title}
                    </h3>
                    <p className="text-rb-gray text-sm">{program.description}</p>
                  </div>

                  {/* Duration and price */}
                  <div className="mb-8 pb-8 border-b border-white/5">
                    <p className="text-rb-gray text-sm mb-2">Duration: {program.duration}</p>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-block bg-rb-green/20 text-rb-green text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                        Launch Price
                      </span>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <div className="text-3xl font-bold text-rb-white">
                        {program.price}
                        <span className="text-lg text-rb-gray font-normal ml-2">one-time</span>
                      </div>
                      <span className="text-rb-gray line-through text-lg">{program.regularPrice}</span>
                    </div>
                    <p className="text-rb-gray/70 text-xs mt-1">Founding member rate — locked in for life</p>
                  </div>

                  {/* Features */}
                  <div className="mb-8 flex-grow">
                    <ul className="space-y-3">
                      {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-rb-green flex-shrink-0 mt-0.5" />
                          <span className="text-rb-white text-sm leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                      program.isPopular
                        ? 'bg-gradient-to-r from-rb-orange to-rb-orange-light text-rb-dark hover:shadow-lg hover:shadow-rb-orange/40'
                        : 'bg-rb-slate/50 text-rb-white border border-rb-orange/30 hover:bg-rb-slate/70 hover:border-rb-orange/50'
                    }`}
                  >
                    Get Started
                  </motion.button>

                  {/* Subtext */}
                  <p className="text-rb-gray text-xs text-center mt-4">
                    {program.isPopular ? '30-day money back guarantee' : 'Flexible payment plans available'}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-16 text-center"
        >
          <p className="text-rb-gray mb-4">
            Not sure which program is right for you?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-lg bg-rb-electric/10 border border-rb-electric/30 text-rb-electric hover:bg-rb-electric/20 hover:border-rb-electric/50 font-semibold transition-all duration-300"
          >
            Schedule a Free Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
