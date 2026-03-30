import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Clock, Lock, MessageCircle } from 'lucide-react';

interface BenefitCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  accentColor: string;
}

const benefits: BenefitCard[] = [
  {
    icon: <Clock className="h-7 w-7" />,
    title: 'Early Access',
    description:
      'Be first to access new courses before public launch. Skip the waitlist and dive in on day one.',
    accentColor: 'rb-orange',
  },
  {
    icon: <Lock className="h-7 w-7" />,
    title: 'Locked-In Pricing',
    description:
      'Founding member rates guaranteed for life, even as prices increase. Lock in the lowest price we\'ll ever offer.',
    accentColor: 'rb-electric',
  },
  {
    icon: <MessageCircle className="h-7 w-7" />,
    title: 'Direct Access',
    description:
      'Private community channel with direct instructor access. Get answers, feedback, and support from the people who built the courses.',
    accentColor: 'rb-purple',
  },
];

export const Testimonials: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    // Simulate async submit
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-rb-dark py-20 md:py-32"
      ref={ref}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-gradient-radial from-rb-purple/10 via-transparent to-transparent blur-3xl opacity-25" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 rounded-full bg-gradient-radial from-rb-electric/10 via-transparent to-transparent blur-3xl opacity-20" />
        <div className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full bg-gradient-radial from-rb-orange/8 via-transparent to-transparent blur-3xl opacity-20" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Be a{' '}
            <span className="gradient-text">Founding Member</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-rb-gray">
            We're launching soon. Founding members get exclusive pricing, lifetime perks, and
            early access to all courses.
          </p>
        </motion.div>

        {/* Benefit Cards */}
        <div className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.6, delay: 0.15 + idx * 0.12 }}
              className={`group relative overflow-hidden rounded-xl border border-rb-slate/30 bg-gradient-to-br from-rb-navy/40 via-rb-slate/20 to-rb-dark/40 p-8 backdrop-blur-md hover:border-${benefit.accentColor}/50 hover:shadow-lg transition-all duration-300`}
            >
              {/* Hover glow */}
              <div
                className={`absolute inset-0 -z-10 bg-gradient-to-br from-${benefit.accentColor}/0 to-${benefit.accentColor}/0 transition-all duration-300 group-hover:from-${benefit.accentColor}/6 group-hover:to-${benefit.accentColor}/3`}
              />

              {/* Icon */}
              <div
                className={`mb-5 inline-flex items-center justify-center rounded-lg bg-${benefit.accentColor}/10 p-3 text-${benefit.accentColor} ring-1 ring-${benefit.accentColor}/20`}
              >
                {benefit.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-rb-white">
                {benefit.title}
              </h3>
              <p className="text-sm leading-relaxed text-rb-gray">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Email Capture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mx-auto max-w-xl text-center"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-lg border border-rb-slate/40 bg-rb-navy/40 px-4 py-3 text-rb-white placeholder-rb-gray/60 backdrop-blur-sm outline-none focus:border-rb-orange/60 focus:ring-2 focus:ring-rb-orange/20 transition-all duration-200"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="shrink-0 rounded-lg bg-gradient-to-r from-rb-orange to-rb-electric px-6 py-3 font-semibold text-rb-white shadow-lg hover:opacity-90 hover:shadow-rb-orange/25 disabled:opacity-60 transition-all duration-200"
                >
                  {loading ? 'Joining...' : 'Join the Waitlist'}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, type: 'spring', stiffness: 200 }}
                className="rounded-xl border border-rb-green/30 bg-rb-green/10 px-6 py-5 text-rb-green backdrop-blur-sm"
              >
                <p className="text-lg font-semibold">You're on the list!</p>
                <p className="mt-1 text-sm text-rb-green/80">
                  We'll reach out the moment we launch. Welcome aboard.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Fine print */}
          {!submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="mt-4 text-xs text-rb-gray/60"
            >
              No spam. We'll only email you when we launch.
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
