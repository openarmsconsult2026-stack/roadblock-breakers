'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Mail, Phone, Globe } from 'lucide-react';

type AIChallenge =
  | 'getting-started'
  | 'prompt-engineering'
  | 'business-integration'
  | 'career-transition'
  | 'other';

type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  challenge: AIChallenge;
  experience: ExperienceLevel;
  goals: string;
  agreed: boolean;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    challenge: 'getting-started',
    experience: 'beginner',
    goals: '',
    agreed: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Name is required';
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }

    if (!formData.agreed) {
      newErrors.agreed = 'You must agree to continue';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://formspree.io/f/xpwzgwkr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Server error');
      }

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          challenge: 'getting-started',
          experience: 'beginner',
          goals: '',
          agreed: false,
        });
      }, 3000);
    } catch {
      setSubmitError('Something went wrong. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, checked } = e.target as any;
    const type = (e.target as HTMLInputElement).type;

    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: false,
      }));
    }
  };

  return (
    <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-rb-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rb-electric/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-rb-orange via-rb-purple to-rb-electric bg-clip-text text-transparent">
              Ready to Break Through?
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-rb-gray text-lg max-w-2xl mx-auto"
          >
            Fill out the form below and we'll reach out within 24 hours to discuss your AI learning
            journey.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col items-center justify-center py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
                  >
                    <CheckCircle className="w-16 h-16 text-rb-green mb-4 mx-auto" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-rb-white mb-2">Application Received!</h3>
                  <p className="text-rb-gray mb-4">
                    Thank you for your interest. We'll be in touch within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  exit={{ opacity: 0 }}
                >
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-rb-white mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-rb-slate/50 border rounded-lg text-rb-white placeholder-rb-gray/50 transition-all ${
                        errors.fullName ? 'border-red-500' : 'border-rb-slate/50'
                      } focus:outline-none focus:ring-2 focus:ring-rb-orange focus:border-transparent backdrop-blur-md`}
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-sm mt-1">Full name is required</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-rb-white mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-rb-slate/50 border rounded-lg text-rb-white placeholder-rb-gray/50 transition-all ${
                        errors.email ? 'border-red-500' : 'border-rb-slate/50'
                      } focus:outline-none focus:ring-2 focus:ring-rb-orange focus:border-transparent backdrop-blur-md`}
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">Valid email is required</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-rb-white mb-2">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-rb-slate/50 border border-rb-slate/50 rounded-lg text-rb-white placeholder-rb-gray/50 transition-all focus:outline-none focus:ring-2 focus:ring-rb-orange focus:border-transparent backdrop-blur-md"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  {/* Challenge Dropdown */}
                  <div>
                    <label htmlFor="challenge" className="block text-sm font-medium text-rb-white mb-2">
                      What's your biggest AI challenge? *
                    </label>
                    <select
                      id="challenge"
                      name="challenge"
                      value={formData.challenge}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-rb-slate/50 border border-rb-slate/50 rounded-lg text-rb-white transition-all focus:outline-none focus:ring-2 focus:ring-rb-orange focus:border-transparent backdrop-blur-md appearance-none cursor-pointer"
                    >
                      <option value="getting-started" className="bg-rb-navy text-rb-white">
                        Getting started with AI
                      </option>
                      <option value="prompt-engineering" className="bg-rb-navy text-rb-white">
                        Prompt engineering
                      </option>
                      <option value="business-integration" className="bg-rb-navy text-rb-white">
                        AI for my business
                      </option>
                      <option value="career-transition" className="bg-rb-navy text-rb-white">
                        Career transition to AI
                      </option>
                      <option value="other" className="bg-rb-navy text-rb-white">
                        Other
                      </option>
                    </select>
                  </div>

                  {/* Experience Level */}
                  <div>
                    <label className="block text-sm font-medium text-rb-white mb-4">
                      Current AI experience level *
                    </label>
                    <div className="space-y-3">
                      {(['beginner', 'intermediate', 'advanced'] as ExperienceLevel[]).map(
                        (level) => (
                          <label key={level} className="flex items-center cursor-pointer group">
                            <input
                              type="radio"
                              name="experience"
                              value={level}
                              checked={formData.experience === level}
                              onChange={handleInputChange}
                              className="w-4 h-4 text-rb-orange bg-rb-slate border-rb-slate/50 cursor-pointer"
                            />
                            <span className="ml-3 text-rb-white group-hover:text-rb-orange transition-colors">
                              {level.charAt(0).toUpperCase() + level.slice(1)}
                            </span>
                          </label>
                        ),
                      )}
                    </div>
                  </div>

                  {/* Goals Textarea */}
                  <div>
                    <label htmlFor="goals" className="block text-sm font-medium text-rb-white mb-2">
                      Tell us more about your goals
                    </label>
                    <textarea
                      id="goals"
                      name="goals"
                      value={formData.goals}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-rb-slate/50 border border-rb-slate/50 rounded-lg text-rb-white placeholder-rb-gray/50 transition-all focus:outline-none focus:ring-2 focus:ring-rb-orange focus:border-transparent backdrop-blur-md resize-none"
                      placeholder="What would you like to achieve with AI?"
                    />
                  </div>

                  {/* Agreement Checkbox */}
                  <label className="flex items-start cursor-pointer group">
                    <input
                      type="checkbox"
                      name="agreed"
                      checked={formData.agreed}
                      onChange={handleInputChange}
                      className="w-4 h-4 mt-1 text-rb-orange bg-rb-slate border-rb-slate/50 rounded cursor-pointer"
                    />
                    <span className="ml-3 text-sm text-rb-gray group-hover:text-rb-white transition-colors">
                      I agree to receive communications from Roadblock Breakers *
                    </span>
                  </label>
                  {errors.agreed && (
                    <p className="text-red-500 text-sm">You must agree to continue</p>
                  )}

                  {/* Error message */}
                  {submitError && (
                    <p className="text-red-400 text-sm text-center">{submitError}</p>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={loading ? undefined : { scale: 1.02 }}
                    whileTap={loading ? undefined : { scale: 0.98 }}
                    className="w-full py-3 px-6 bg-gradient-to-r from-rb-orange to-rb-purple text-rb-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-rb-orange/30 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <svg
                          className="w-4 h-4 animate-spin"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Submit Your Application
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-rb-white mb-6">Get in Touch</h3>

            {/* Email Card */}
            <motion.div
              whileHover={{ translateY: -4 }}
              className="p-6 bg-rb-slate/40 border border-rb-slate/50 rounded-lg backdrop-blur-md hover:border-rb-orange/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-rb-orange/20 rounded-lg">
                  <Mail className="w-6 h-6 text-rb-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-rb-white mb-1">Email</h4>
                  <a
                    href="mailto:hello@roadblockbreakers.com"
                    className="text-rb-gray hover:text-rb-electric transition-colors"
                  >
                    hello@roadblockbreakers.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              whileHover={{ translateY: -4 }}
              className="p-6 bg-rb-slate/40 border border-rb-slate/50 rounded-lg backdrop-blur-md hover:border-rb-electric/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-rb-electric/20 rounded-lg">
                  <Phone className="w-6 h-6 text-rb-electric" />
                </div>
                <div>
                  <h4 className="font-semibold text-rb-white mb-1">Phone</h4>
                  <a
                    href="tel:+15551234567"
                    className="text-rb-gray hover:text-rb-electric transition-colors"
                  >
                    (555) 123-4567
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Location Card */}
            <motion.div
              whileHover={{ translateY: -4 }}
              className="p-6 bg-rb-slate/40 border border-rb-slate/50 rounded-lg backdrop-blur-md hover:border-rb-green/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-rb-green/20 rounded-lg">
                  <Globe className="w-6 h-6 text-rb-green" />
                </div>
                <div>
                  <h4 className="font-semibold text-rb-white mb-1">Location</h4>
                  <p className="text-rb-gray">Online Worldwide</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
