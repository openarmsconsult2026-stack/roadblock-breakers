import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  BookOpen,
  Target,
  Award,
  Globe,
  Star,
  DollarSign,
} from 'lucide-react';

interface Outcome {
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const OutcomeCard: React.FC<{
  outcome: Outcome;
  index: number;
  isInView: boolean;
}> = ({ outcome, index, isInView }) => {
  const Icon = outcome.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-xl border border-rb-slate/30 bg-gradient-to-br from-rb-navy/50 to-rb-dark/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-rb-orange/50 hover:shadow-lg hover:shadow-rb-orange/10"
    >
      {/* Gradient background on hover */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rb-orange/0 to-rb-electric/0 transition-all duration-300 group-hover:from-rb-orange/5 group-hover:to-rb-electric/5" />

      {/* Icon */}
      <div className="mb-6 flex justify-between items-start">
        <div className="rounded-lg bg-rb-slate/30 p-3 transition-transform duration-300 group-hover:scale-110 group-hover:bg-rb-orange/20">
          <Icon className="h-6 w-6 text-rb-orange transition-colors duration-300 group-hover:text-rb-electric" />
        </div>
      </div>

      {/* Label */}
      <div className="mb-2 text-2xl font-bold tracking-tight">
        <span className="gradient-text">{outcome.label}</span>
      </div>

      {/* Description */}
      <p className="text-sm font-medium text-rb-gray transition-colors duration-300 group-hover:text-rb-white">
        {outcome.description}
      </p>
    </motion.div>
  );
};

const SkillGrowthChart: React.FC<{ isInView: boolean }> = ({ isInView }) => {
  const weeks = [
    { week: 'Wk 1', value: 15 },
    { week: 'Wk 3', value: 35 },
    { week: 'Wk 5', value: 55 },
    { week: 'Wk 7', value: 72 },
    { week: 'Wk 9', value: 85 },
    { week: 'Wk 12', value: 97 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="col-span-full rounded-xl border border-rb-slate/30 bg-gradient-to-br from-rb-navy/50 to-rb-dark/50 p-8 backdrop-blur-sm"
    >
      <h3 className="mb-8 text-lg font-semibold text-rb-white">
        Projected Skill Growth Over 12 Weeks
      </h3>

      <div className="flex items-end justify-between gap-3 h-64">
        {weeks.map((item, idx) => (
          <motion.div
            key={idx}
            className="flex flex-col items-center gap-2 flex-1"
            initial={{ opacity: 0, height: 0 }}
            animate={
              isInView
                ? { opacity: 1, height: '100%' }
                : { opacity: 0, height: 0 }
            }
            transition={{ duration: 0.8, delay: 0.1 + idx * 0.1 }}
          >
            {/* Bar */}
            <motion.div
              className="relative w-full rounded-t-lg bg-gradient-to-t from-rb-orange to-rb-orange-light shadow-lg shadow-rb-orange/20 transition-all duration-300 hover:shadow-xl hover:shadow-rb-orange/40"
              initial={{ height: 0 }}
              animate={
                isInView ? { height: `${item.value}%` } : { height: 0 }
              }
              transition={{
                duration: 1,
                delay: 0.1 + idx * 0.1,
                ease: 'easeOut',
              }}
              style={{ minHeight: '8px' }}
            >
              {/* Value label on top of bar */}
              <div className="absolute -top-6 left-0 right-0 text-center text-sm font-semibold text-rb-orange">
                {isInView && item.value}%
              </div>
            </motion.div>

            {/* Week label */}
            <p className="text-xs font-medium text-rb-gray">{item.week}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export const Statistics: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const outcomes: Outcome[] = [
    {
      label: 'AI Fluency',
      description: 'Go from confused to confident with ChatGPT, Claude, and Gemini',
      icon: BookOpen,
    },
    {
      label: 'Prompt Mastery',
      description: 'Write prompts that get results on the first try',
      icon: Target,
    },
    {
      label: 'Portfolio Projects',
      description: 'Build real AI-powered tools you can show employers',
      icon: Award,
    },
    {
      label: 'Learn Anywhere',
      description: '100% online with live sessions and recordings',
      icon: Globe,
    },
    {
      label: 'Expert Feedback',
      description: 'Personal guidance from working AI professionals',
      icon: Star,
    },
    {
      label: 'Career-Ready Skills',
      description: 'Skills employers are actively hiring for right now',
      icon: DollarSign,
    },
  ];

  return (
    <section
      id="statistics"
      className="relative overflow-hidden bg-rb-dark py-20 md:py-32"
      ref={ref}
    >
      {/* Radial gradient background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-radial from-rb-orange/10 via-transparent to-transparent blur-3xl opacity-30" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-radial from-rb-electric/10 via-transparent to-transparent blur-3xl opacity-20" />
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
            <span className="gradient-text">What You'll Walk Away With</span>
          </h2>
          <p className="text-lg text-rb-gray">
            Practical skills you can use from day one
          </p>
        </motion.div>

        {/* Outcomes Grid */}
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((outcome, idx) => (
            <OutcomeCard
              key={idx}
              outcome={outcome}
              index={idx}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Skill Growth Chart */}
        <SkillGrowthChart isInView={isInView} />
      </div>
    </section>
  );
};
