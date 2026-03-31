import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import AnimatedCounter from './ui/AnimatedCounter';
import heroImg from '../assets/coffee3.png';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 1000, suffix: 'm', label: 'Altitude' },
  { value: 2500, suffix: 'mm', label: 'Annual Rainfall' },
  { value: 12, suffix: '°N', label: 'Latitude' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: -15,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      <div
        ref={imageRef}
        className="absolute inset-0 -top-[10%] -bottom-[10%] will-change-transform"
      >
        <img
          src={heroImg}
          alt="Misty sunrise over the Western Ghats coffee plantations of Coorg"
          className="w-full h-full object-cover animate-ken-burns"
          loading="eager"
          decoding="auto"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-soil/60 via-soil/40 to-soil" />
        <div className="absolute inset-0 bg-gradient-to-r from-soil/40 to-transparent" />
      </div>

      <div className="grain-overlay" aria-hidden="true" />

      <div ref={contentRef} className="relative z-10 container-wide text-center">
        <motion.p
          className="section-label mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Kodagu, Karnataka &mdash; Western Ghats
        </motion.p>

        <h1 className="font-display italic text-display-xl text-parchment mb-8">
          {'From the Western Ghats'.split(' ').map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-[0.3em]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.5 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
          <br />
          {'to Your Cup'.split(' ').map((word, i) => (
            <motion.span
              key={`b-${i}`}
              className="inline-block mr-[0.3em]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 1.0 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="text-parchment/90 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-body leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          A single-estate story of shade-grown coffee, monsoon mist, and six
          generations of craft — from 1,000 metres above sea level
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-8 md:gap-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl text-gold font-semibold">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  duration={2.5}
                  className="font-display text-3xl md:text-4xl text-gold font-semibold"
                />
              </div>
              <p className="text-mist/50 text-xs uppercase tracking-[0.2em] mt-1 font-body">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.0 }}
        >
          <a
            href="#journey"
            className="px-6 py-3 border border-parchment/40 text-parchment text-sm font-body font-medium rounded-sm hover:bg-parchment/10 transition-colors duration-300"
          >
            Explore the Journey
          </a>
          <a
            href="#process"
            className="px-6 py-3 border border-parchment/40 text-parchment text-sm font-body font-medium rounded-sm hover:bg-parchment/10 transition-colors duration-300"
          >
            See How It's Made
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
      >
        <a
          href="#story"
          className="flex flex-col items-center gap-2 text-mist/40 hover:text-mist/80 transition-colors"
          aria-label="Scroll to explore"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-body">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
