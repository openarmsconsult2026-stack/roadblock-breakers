import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'

interface NavbarProps {
  onNavigate?: (section: string) => void
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Handle scroll effect for backdrop blur
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (section: string) => {
    setIsOpen(false)
    onNavigate?.(section)
    // Smooth scroll to section
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Programs', id: 'programs' },
    { label: 'Statistics', id: 'statistics' },
    { label: 'Contact', id: 'contact' },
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
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.2 },
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.2 },
    },
  }

  const mobileItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-md bg-[#0A0A0F]/80 border-b border-[#1B2838]/50 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="p-2 rounded-lg bg-[#FF6B35]/10 group-hover:bg-[#FF6B35]/20 transition-colors">
              <Zap className="w-6 h-6 text-[#FF6B35]" strokeWidth={2.5} />
            </div>
            <div className="flex gap-1">
              <span className="font-bold text-lg tracking-tight text-[#F0F0F5]">
                ROADBLOCK
              </span>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] bg-clip-text text-transparent">
                BREAKERS
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                variants={itemVariants}
                onClick={() => handleNavClick(item.id)}
                className="px-4 py-2 text-sm font-medium text-[#8892A0] hover:text-[#00D4FF] transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B35] to-[#00D4FF] group-hover:w-full transition-all duration-300"></span>
              </motion.button>
            ))}
          </motion.div>

          {/* CTA Button (Desktop) */}
          <motion.div variants={itemVariants} className="hidden md:block">
            <button
              onClick={() => handleNavClick('contact')}
              className="px-6 py-2.5 rounded-lg font-semibold text-[#0A0A0F] bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] hover:shadow-lg hover:shadow-[#FF6B35]/30 transition-all duration-300 text-sm tracking-wide"
            >
              Start Breaking Through
            </button>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            variants={itemVariants}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-[#8892A0] hover:text-[#00D4FF] hover:bg-[#1B2838]/50 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden border-t border-[#1B2838]/50 backdrop-blur-md bg-[#0A0A0F]/95"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  variants={mobileItemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-left px-4 py-3 rounded-lg text-[#8892A0] hover:text-[#00D4FF] hover:bg-[#1B2838]/50 transition-colors duration-200 font-medium"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                variants={mobileItemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: navItems.length * 0.05 }}
                onClick={() => handleNavClick('contact')}
                className="w-full px-4 py-3 rounded-lg font-semibold text-[#0A0A0F] bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] hover:shadow-lg hover:shadow-[#FF6B35]/30 transition-all duration-300 mt-2"
              >
                Start Breaking Through
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
