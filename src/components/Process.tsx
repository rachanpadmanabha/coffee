import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Sun, Flame } from 'lucide-react';

const METHODS = [
  {
    id: 'washed',
    label: 'Washed',
    icon: Droplets,
    color: 'text-blue-400',
    summary: 'Clean, bright, and transparent - lets the terroir sing.',
    steps: [
      { step: 'Harvest', detail: 'Hand-pick only ripe red cherries' },
      { step: 'Depulp', detail: 'Remove fruit skin within 12 hours' },
      { step: 'Ferment', detail: '24–36 hours in water tanks' },
      { step: 'Wash', detail: 'Channel-washed to remove mucilage' },
      { step: 'Dry', detail: 'Sun-dried on raised beds for 14–21 days' },
    ],
    timing: '14–20 days total',
    flavor: 'Bright citrus, caramel sweetness, clean finish',
    grind: 'Medium',
  },
  {
    id: 'natural',
    label: 'Natural',
    icon: Sun,
    color: 'text-amber-400',
    summary: 'Bold, fruity, and wine-like - the cherry does the work.',
    steps: [
      { step: 'Harvest', detail: 'Select peak-ripeness cherries' },
      { step: 'Sort', detail: 'Float-test to remove underripes' },
      { step: 'Dry Whole', detail: 'Sun-dry whole cherry on raised beds' },
      { step: 'Turn', detail: 'Rake every 2 hours for even drying' },
      { step: 'Hull', detail: 'Remove dried fruit after 3–4 weeks' },
    ],
    timing: '21–30 days total',
    flavor: 'Blueberry, dark chocolate, wine-like body',
    grind: 'Medium-coarse',
  },
  {
    id: 'honey',
    label: 'Honey',
    icon: Flame,
    color: 'text-gold',
    summary: 'Syrupy, complex, the best of both worlds.',
    steps: [
      { step: 'Harvest', detail: 'Hand-picked at perfect ripeness' },
      { step: 'Depulp', detail: 'Skin removed, mucilage left intact' },
      { step: 'Dry with Mucilage', detail: 'Sun-dried with sticky layer on' },
      { step: 'Monitor', detail: 'Control fermentation via shade/exposure' },
      { step: 'Hull', detail: 'Remove parchment after 15–20 days' },
    ],
    timing: '15–20 days total',
    flavor: 'Stone fruit, brown sugar, velvety mouthfeel',
    grind: 'Medium',
  },
];

export default function Process() {
  const [activeTab, setActiveTab] = useState('washed');
  const activeMethod = METHODS.find((m) => m.id === activeTab)!;

  return (
    <section id="process" className="py-24 md:py-40 bg-bark/30">
      <div className="container-wide">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Processing</p>
          <h2 className="font-display italic text-display-lg text-parchment">
            How We Process
          </h2>
          <p className="text-parchment/90 text-lg mt-4 max-w-xl mx-auto leading-relaxed font-body">
            Three methods, three personalities. The same cherry, transformed by
            how we treat it after harvest.
          </p>
        </div>

        <div className="flex justify-center gap-2 md:gap-4 mb-12" role="tablist" aria-label="Coffee processing methods">
          {METHODS.map((method) => (
            <button
              key={method.id}
              role="tab"
              id={`tab-${method.id}`}
              aria-selected={activeTab === method.id}
              aria-controls={`tabpanel-${method.id}`}
              onClick={() => setActiveTab(method.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-body uppercase tracking-[0.15em] transition-all duration-300 ${
                activeTab === method.id
                  ? 'bg-cherry/15 text-parchment border border-cherry/50'
                  : 'text-mist/50 hover:text-mist/80 border border-transparent'
              }`}
            >
              <method.icon size={16} />
              {method.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            role="tabpanel"
            id={`tabpanel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass-card rounded-2xl p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <activeMethod.icon size={24} className={activeMethod.color} />
                <h3 className="font-display italic text-2xl md:text-3xl text-parchment">
                  {activeMethod.label} Process
                </h3>
              </div>

              <p className="pull-quote text-gold/80 mb-10">
                "{activeMethod.summary}"
              </p>

              <div className="flex flex-row gap-4 overflow-x-auto pb-4 mb-10 scrollbar-hide">
                {activeMethod.steps.map((step, i) => (
                  <motion.div
                    key={step.step}
                    className="flex-shrink-0 flex flex-col items-start gap-1 min-w-[140px] p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <span className="font-display text-[48px] leading-none text-gold/30 font-semibold">
                      {i + 1}
                    </span>
                    <p className="text-gold text-[11px] uppercase tracking-[0.25em] font-body font-medium">
                      {step.step}
                    </p>
                    <p className="text-parchment text-base mt-1 font-body leading-snug">{step.detail}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div>
                  <p className="text-mist/40 text-xs uppercase tracking-wider font-body mb-1">
                    Timeline
                  </p>
                  <p className="text-parchment font-body text-lg">
                    {activeMethod.timing}
                  </p>
                </div>
                <div>
                  <p className="text-mist/40 text-xs uppercase tracking-wider font-body mb-1">
                    Flavor Profile
                  </p>
                  <p className="text-parchment font-body text-lg">
                    {activeMethod.flavor}
                  </p>
                </div>
                <div>
                  <p className="text-mist/40 text-xs uppercase tracking-wider font-body mb-1">
                    Recommended Grind
                  </p>
                  <p className="text-parchment font-body text-lg">
                    {activeMethod.grind}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
