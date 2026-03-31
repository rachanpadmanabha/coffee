import { motion } from 'framer-motion';
import heroImg from '../../assets/coffe1.png';

export default function OrderHero() {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: '28vh', maxHeight: '38vh', height: '34vh' }}
    >
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Roasted Coorg coffee beans"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(28,18,8,0.4) 0%, rgba(28,18,8,0.75) 60%, rgba(28,18,8,0.97) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.p
          className="text-gold text-[11px] uppercase tracking-[0.25em] font-body font-medium mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Single Estate &middot; Coorg &middot; India
        </motion.p>

        <motion.h1
          className="font-display italic text-parchment mb-4"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.1,
            textShadow: '0 2px 24px rgba(28,18,8,0.8)',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Order Your Bag
        </motion.h1>

        <motion.p
          className="text-mist text-base font-body max-w-md mx-auto"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          Hand-picked, sun-dried, roasted to order. Ships within 3 days.
        </motion.p>
      </div>
    </section>
  );
}
