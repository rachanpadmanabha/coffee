import { motion, useReducedMotion } from 'framer-motion';
import { Leaf, Droplets, Bird, Shield } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import coffee4 from '../assets/coffee4.png';

const POINTS = [
  {
    icon: Leaf,
    title: 'Shade-Grown Only',
    description: 'Every plant grows beneath native silver oak, rosewood, and jackfruit canopy.',
  },
  {
    icon: Shield,
    title: 'Zero Pesticides',
    description: 'Companion planting with pepper and cardamom creates natural pest deterrence.',
  },
  {
    icon: Droplets,
    title: 'Water Recycling',
    description: 'Pulping water is filtered and returned to the estate — zero discharge.',
  },
  {
    icon: Bird,
    title: 'Wildlife Corridor',
    description: 'Buffer zones protect elephants, giant squirrels, and endemic birds.',
  },
];

export default function Sustainability() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-24 md:py-40 bg-soil">
      <div ref={ref} className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 md:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <p className="section-label mb-4">Sustainability</p>
            <h2 className="font-display italic text-display-md text-parchment mb-8">
              Grown with Care
            </h2>
            <p className="text-parchment text-lg mb-10 leading-relaxed font-body">
              We believe the best coffee comes from land that's cared for — not
              exploited. Our practices aren't marketing; they're survival. The
              same soil that feeds our trees will feed our grandchildren's.
            </p>

            <div className="space-y-8">
              {POINTS.map((point, i) => (
                <motion.div
                  key={point.title}
                  className="flex items-start gap-4 p-4 rounded-xl cursor-pointer group/card"
                  style={{ border: '1px solid rgba(245,236,215,0.08)' }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReduced ? {} : {
                    scale: 1.03,
                    boxShadow: '0 8px 40px rgba(201,146,42,0.15)',
                    borderColor: 'rgba(201,146,42,0.4)',
                    transition: { duration: 0.2, ease: 'easeOut' },
                  }}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-leaf/20 flex items-center justify-center transition-transform duration-200 group-hover/card:scale-110">
                    <point.icon size={18} className="text-leaf" />
                  </div>
                  <div>
                    <h3 className="text-gold text-[11px] uppercase tracking-[0.25em] font-body font-medium mb-1">
                      {point.title}
                    </h3>
                    <p className="text-mist text-base leading-relaxed font-body">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <motion.div
              className="relative aspect-[4/5] rounded-xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={coffee4}
                alt="Aerial view of a traditional Coorg estate house surrounded by dense shade-grown coffee plantation"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
