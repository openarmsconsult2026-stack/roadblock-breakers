'use client';

import { motion } from 'framer-motion';
import { X, Share2, Play, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Twitter',
      icon: X,
      href: '#',
      color: 'hover:text-rb-electric',
    },
    {
      name: 'LinkedIn',
      icon: Share2,
      href: '#',
      color: 'hover:text-rb-electric',
    },
    {
      name: 'YouTube',
      icon: Play,
      href: '#',
      color: 'hover:text-rb-orange',
    },
    {
      name: 'Instagram',
      icon: Heart,
      href: '#',
      color: 'hover:text-rb-purple',
    },
  ];

  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Programs', href: '#' },
    { name: 'Statistics', href: '#' },
    { name: 'Contact', href: '#contact' },
  ];

  const programs = [
    { name: 'AI Foundations', href: '#' },
    { name: 'Prompt Engineering', href: '#' },
    { name: 'Business Integration', href: '#' },
  ];

  const legal = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="relative border-t border-rb-slate/50 bg-gradient-to-b from-rb-navy/50 to-rb-dark">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rb-orange/50 to-transparent"></div>

      {/* Background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rb-purple/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-rb-electric/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-rb-orange to-rb-purple bg-clip-text text-transparent mb-2">
                Roadblock Breakers
              </h2>
              <p className="text-rb-gray text-sm leading-relaxed">
                Break through barriers to AI mastery. Learn, grow, and transform your future.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    whileHover={{ scale: 1.2, y: -2 }}
                    className={`p-2 bg-rb-slate/30 rounded-lg text-rb-gray transition-colors ${social.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-lg font-semibold text-rb-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-rb-gray hover:text-rb-orange transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Programs */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-lg font-semibold text-rb-white">Programs</h3>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.name}>
                  <a
                    href={program.href}
                    className="text-rb-gray hover:text-rb-electric transition-colors text-sm"
                  >
                    {program.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-lg font-semibold text-rb-white">Legal</h3>
            <ul className="space-y-3">
              {legal.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-rb-gray hover:text-rb-purple transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-rb-slate/30"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-rb-gray text-sm">
              © {currentYear} Roadblock Breakers. All rights reserved.
            </p>
            <p className="text-rb-gray text-sm italic">Built with determination</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
