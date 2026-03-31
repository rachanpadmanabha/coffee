import { motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { Clock, Thermometer, Scale } from 'lucide-react';
import h2rbfkhjb from '../assets/3h2rbfkhjb.png';

const METHODS = [
  {
    title: 'Pour Over',
    subtitle: 'Clean & Delicate',
    ratio: '1:16',
    grind: 'Medium-fine',
    temp: '92–96°C',
    time: '3:30',
    steps: [
      'Rinse filter with hot water',
      '15g coffee, 240ml water',
      '30ml bloom for 30 seconds',
      'Pour in slow circles to 240ml',
      'Total draw-down: 3:30',
    ],
    notes: 'Highlights Coorg citrus and caramel sweetness',
  },
  {
    title: 'French Press',
    subtitle: 'Rich & Full-Bodied',
    ratio: '1:15',
    grind: 'Coarse',
    temp: '93°C',
    time: '4:00',
    steps: [
      'Preheat press with hot water',
      '18g coffee, coarse like sea salt',
      'Pour 270ml water, stir once',
      'Steep 4 minutes, no peeking',
      'Press slowly, pour immediately',
    ],
    notes: 'Amplifies the chocolate and spice body',
  },
  {
    title: 'Espresso',
    subtitle: 'Intense & Concentrated',
    ratio: '1:2',
    grind: 'Fine',
    temp: '93°C',
    time: '0:28',
    steps: [
      'Dose 18g into portafilter',
      'Distribute and tamp level',
      'Extract 36ml in 25–30 seconds',
      'Look for tiger-striping crema',
      'Serve immediately',
    ],
    notes: 'Dark chocolate, black pepper, wild cardamom — thick crema with red-brown hue',
  },
];

export default function Brew() {
  const navigate = useNavigate();
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const prefersReduced = useReducedMotion();

  return (
    <section id="brew" className="py-24 md:py-40 bg-bark/20">
      <div ref={ref} className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 md:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <p className="section-label mb-4">Brew Guide</p>
            <h2 className="font-display italic text-display-md text-parchment mb-6">
              Brew Like We Do
            </h2>
            <p className="text-parchment text-lg mb-8 leading-relaxed font-body">
              Coorg coffee rewards patience. These are our tested recipes —
              designed to unlock the estate's signature notes of dark chocolate,
              black pepper, and wild cardamom.
            </p>
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl hidden lg:block">
              <img
                src={h2rbfkhjb}
                alt="Barista pouring steamed milk into a cup of Coorg coffee, creating latte art"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {METHODS.map((method, i) => (
              <motion.div
                key={method.title}
                role="article"
                tabIndex={0}
                className="glass-card rounded-2xl p-6 md:p-8 group hover:bg-white/[0.08] transition-all duration-500 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-gold/50 border-t-2 border-t-transparent hover:border-t-gold"
                style={{ border: '1px solid rgba(245,236,215,0.08)' }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReduced ? {} : {
                  y: -4,
                  scale: 1.03,
                  boxShadow: '0 8px 40px rgba(201,146,42,0.15)',
                  borderColor: 'rgba(201,146,42,0.4)',
                  transition: { duration: 0.2, ease: 'easeOut' },
                }}
              >
                <div className="mb-6">
                  <p className="text-gold text-[11px] uppercase tracking-[0.25em] font-body font-medium mb-2">
                    {method.subtitle}
                  </p>
                  <h3 className="font-display italic text-2xl md:text-3xl text-parchment">
                    {method.title}
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Scale size={14} className="text-gold" />
                    <div>
                      <p className="text-[10px] text-mist/40 uppercase tracking-wider font-body">
                        Ratio
                      </p>
                      <p className="text-parchment text-sm font-medium font-body">
                        {method.ratio}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer size={14} className="text-cherry" />
                    <div>
                      <p className="text-[10px] text-mist/40 uppercase tracking-wider font-body">
                        Temp
                      </p>
                      <p className="text-parchment text-sm font-medium font-body">
                        {method.temp}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-leaf" />
                    <div>
                      <p className="text-[10px] text-mist/40 uppercase tracking-wider font-body">
                        Time
                      </p>
                      <p className="text-parchment text-sm font-medium font-body">
                        {method.time}
                      </p>
                    </div>
                  </div>
                </div>

                <ol className="space-y-2 mb-6">
                  {method.steps.map((step, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <span className="text-gold/60 font-body text-xs mt-0.5 flex-shrink-0">
                        {String(j + 1).padStart(2, '0')}
                      </span>
                      <span className="text-parchment/80 text-base">{step}</span>
                    </li>
                  ))}
                </ol>

                <p className="text-mist text-sm italic font-body">
                  {method.notes}
                </p>
              </motion.div>
            ))}

            <div className="text-center mt-8">
              <motion.button
                onClick={() => navigate('/order')}
                className="inline-flex items-center gap-3 px-10 py-4 bg-cherry hover:bg-cherry/80 text-parchment rounded-full text-sm uppercase tracking-[0.2em] font-body font-semibold transition-colors duration-300"
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(139,37,0,0)',
                    '0 0 0 12px rgba(139,37,0,0)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Order a Bag
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
