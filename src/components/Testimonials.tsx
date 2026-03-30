import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  accentColor: 'orange' | 'electric' | 'purple';
  height: 'short' | 'medium' | 'tall';
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      'This course completely transformed how I approach AI in my business. The practical tools alone saved me hours every week.',
    name: 'Sarah Chen',
    role: 'Product Manager',
    company: 'TechStartup Inc',
    rating: 5,
    accentColor: 'orange',
    height: 'medium',
  },
  {
    id: 2,
    quote:
      'I was intimidated by AI before this. Now I\'m confidently implementing it into my workflows. Game changer.',
    name: 'Marcus Thompson',
    role: 'Marketing Director',
    company: 'Global Brands Co',
    rating: 5,
    accentColor: 'electric',
    height: 'short',
  },
  {
    id: 3,
    quote:
      'The structure and pacing of this course is exceptional. It broke down complex AI concepts into actionable steps I could immediately apply.',
    name: 'Elena Rodriguez',
    role: 'Entrepreneur',
    company: 'Self-Employed',
    rating: 5,
    accentColor: 'purple',
    height: 'tall',
  },
  {
    id: 4,
    quote:
      'I recommended this to my entire team. Everyone walked away with concrete skills and a newfound confidence with AI tools.',
    name: 'David Kim',
    role: 'Operations Lead',
    company: 'Enterprise Solutions',
    rating: 5,
    accentColor: 'orange',
    height: 'medium',
  },
  {
    id: 5,
    quote:
      'The real-world examples made all the difference. Finally, an AI course that doesn\'t get lost in the theory.',
    name: 'Jessica Webb',
    role: 'Content Creator',
    company: 'Digital Media Co',
    rating: 5,
    accentColor: 'electric',
    height: 'tall',
  },
  {
    id: 6,
    quote:
      'Best investment I\'ve made in my professional development. The ROI has already paid for itself multiple times over.',
    name: 'Robert Jackson',
    role: 'Consultant',
    company: 'Advisory Group LLC',
    rating: 5,
    accentColor: 'purple',
    height: 'short',
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating
            ? 'fill-rb-orange text-rb-orange'
            : 'text-rb-slate fill-rb-slate'
        }`}
      />
    ))}
  </div>
);

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
  isInView: boolean;
  isMobile: boolean;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  testimonial,
  index,
  isInView,
  isMobile,
}) => {
  const accentColorMap = {
    orange: 'rb-orange',
    electric: 'rb-electric',
    purple: 'rb-purple',
  };

  const heightClass = isMobile
    ? 'h-auto'
    : {
        short: 'md:h-72',
        medium: 'md:h-96',
        tall: 'md:h-[28rem]',
      }[testimonial.height];

  return (
    <motion.div
      initial={isMobile ? { opacity: 0 } : { opacity: 0, y: 20 }}
      animate={
        isInView
          ? isMobile
            ? { opacity: 1 }
            : { opacity: 1, y: 0 }
          : isMobile
            ? { opacity: 0 }
            : { opacity: 0, y: 20 }
      }
      transition={{
        duration: 0.6,
        delay: isMobile ? 0 : index * 0.1,
      }}
      className={`group relative overflow-hidden rounded-xl border border-rb-slate/30 bg-gradient-to-br from-rb-navy/40 via-rb-slate/20 to-rb-dark/40 p-6 md:p-8 backdrop-blur-md transition-all duration-300 hover:border-${accentColorMap[testimonial.accentColor]}/50 hover:shadow-lg ${heightClass}`}
    >
      {/* Gradient glow on hover */}
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-br from-${accentColorMap[testimonial.accentColor]}/0 to-${accentColorMap[testimonial.accentColor]}/0 transition-all duration-300 group-hover:from-${accentColorMap[testimonial.accentColor]}/5 group-hover:to-${accentColorMap[testimonial.accentColor]}/3`}
      />

      {/* Quote mark */}
      <div className={`mb-4 text-6xl font-bold text-${accentColorMap[testimonial.accentColor]} opacity-20 transition-opacity duration-300 group-hover:opacity-30`}>
        "
      </div>

      {/* Quote text */}
      <blockquote className="mb-6 flex-1 text-sm md:text-base leading-relaxed text-rb-white/90 transition-colors duration-300 group-hover:text-rb-white">
        {testimonial.quote}
      </blockquote>

      {/* Divider */}
      <div className="mb-4 h-px w-12 bg-gradient-to-r from-rb-slate to-transparent" />

      {/* Author info */}
      <div className="space-y-2">
        <div>
          <p className="font-semibold text-rb-white">{testimonial.name}</p>
          <p className="text-xs text-rb-gray">{testimonial.role}</p>
          <p className="text-xs text-rb-gray/70">{testimonial.company}</p>
        </div>

        {/* Star rating */}
        <div className="pt-2">
          <StarRating rating={testimonial.rating} />
        </div>
      </div>
    </motion.div>
  );
};

const MobileCarousel: React.FC<{ testimonials: Testimonial[]; isInView: boolean }> = ({
  testimonials,
  isInView,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (scrollContainerRef.current) {
        setCanScroll(
          scrollContainerRef.current.scrollWidth >
            scrollContainerRef.current.clientWidth
        );
      }
    };

    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  return (
    <div className="relative">
      <motion.div
        ref={scrollContainerRef}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
      >
        {testimonials.map((testimonial, idx) => (
          <div
            key={testimonial.id}
            className="min-w-full sm:min-w-[calc(50%-0.5rem)] snap-center"
          >
            <TestimonialCard
              testimonial={testimonial}
              index={idx}
              isInView={isInView}
              isMobile={true}
            />
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      {canScroll && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="flex items-center gap-2 text-xs text-rb-gray px-3">
            <span>Swipe</span>
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="ml-1"
            >
              →
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export const Testimonials: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-rb-dark py-20 md:py-32"
      ref={ref}
    >
      {/* Radial gradient background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-gradient-radial from-rb-purple/10 via-transparent to-transparent blur-3xl opacity-25" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 rounded-full bg-gradient-radial from-rb-electric/10 via-transparent to-transparent blur-3xl opacity-20" />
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
            <span className="gradient-text">Hear From Real Learners</span>
          </h2>
          <p className="text-lg text-rb-gray">
            Join thousands who've overcome their AI barriers
          </p>
        </motion.div>

        {/* Desktop Masonry Grid */}
        {!isMobile ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={idx}
                isInView={isInView}
                isMobile={false}
              />
            ))}
          </div>
        ) : (
          /* Mobile Carousel */
          <MobileCarousel testimonials={testimonials} isInView={isInView} />
        )}
      </div>
    </section>
  );
};
