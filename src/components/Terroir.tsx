import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Mountain, CloudRain, Trees } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useInView } from '../hooks/useInView';
import uhluhwrg from '../assets/uhluhwrg.png';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    icon: Mountain,
    stat: '1,000m+',
    title: 'Altitude',
    description:
      'High-altitude cultivation slows cherry maturation, concentrating sugars and developing complex flavour compounds impossible at lower elevations.',
  },
  {
    icon: CloudRain,
    stat: '2,500mm',
    title: 'Annual Rainfall',
    description:
      'The monsoon delivers a deluge that washes the soil clean, hydrates deep root systems, and creates the mist-shrouded microclimate that defines Coorg terroir.',
  },
  {
    icon: Trees,
    stat: '40%+',
    title: 'Shade Cover',
    description:
      'Native silver oak, rosewood, and jackfruit trees form a living canopy - regulating temperature, enriching soil with leaf litter, and sheltering bird populations.',
  },
];

export default function Terroir() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { ref: inViewRef, isInView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    });

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="terroir"
      className="relative min-h-screen flex items-center overflow-hidden py-24 md:py-0"
    >
      <div ref={imageRef} className="absolute inset-0 -top-[20%] -bottom-[20%]">
        <img
          src={uhluhwrg}
          alt="Sunlight streaming through tall shade trees over a Coorg coffee plantation"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-soil/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-soil via-transparent to-soil/50" />
      </div>

      <div ref={inViewRef} className="relative z-10 container-wide">
        <div className="max-w-3xl mb-16 md:mb-24">
          <p className="section-label mb-4">Terroir</p>
          <h2 className="font-display italic text-display-lg text-parchment mb-6">
            The Land Speaks
          </h2>
          <p className="text-parchment text-lg leading-relaxed font-body">
            Terroir is the taste of place - the sum of soil, altitude, rainfall,
            and shade that makes one estate's coffee unmistakably different from
            another. In Coorg, the volcanic laterite soil, the monsoon rhythm,
            and the biodiversity of the Western Ghats conspire to produce a cup
            with deep chocolate undertones, spice-forward complexity, and a body
            as full as the land itself.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              className="glass-card p-8 rounded-xl cursor-pointer"
              style={{ border: '1px solid rgba(245,236,215,0.08)' }}
              initial={{ opacity: 0, y: 40, x: i === 0 ? -30 : i === 2 ? 30 : 0 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, x: 0 }
                  : { opacity: 0, y: 40, x: i === 0 ? -30 : i === 2 ? 30 : 0 }
              }
              transition={{
                duration: 0.8,
                delay: 0.2 + i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={prefersReduced ? {} : {
                scale: 1.03,
                boxShadow: '0 8px 40px rgba(201,146,42,0.15)',
                borderColor: 'rgba(201,146,42,0.4)',
                transition: { duration: 0.2, ease: 'easeOut' },
              }}
            >
              <card.icon size={28} className="text-gold mb-4" />
              <p className="font-display text-4xl md:text-5xl text-parchment font-bold mb-2">
                {card.stat}
              </p>
              <h3 className="text-gold text-sm uppercase tracking-[0.2em] font-body mb-3">
                {card.title}
              </h3>
              <p className="text-mist text-base leading-relaxed font-body">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
