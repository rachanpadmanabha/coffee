import AnimatedCounter from './ui/AnimatedCounter';
import LottiePlayer from './ui/LottiePlayer';
import coffeeBreakLottie from '../assets/coffee_break.lottie';

const STATS: { end: number; suffix: string; label: string; note?: string }[] = [
  { end: 2, suffix: ' Acres', label: 'Estate Size' },
  { end: 1200, suffix: '+', label: 'Coffee Trees', note: 'High-density shade planting - interplanted with pepper and cardamom' },
  { end: 2000, suffix: 'kg', label: 'Annual Yield' },
  { end: 6, suffix: 'th Gen', label: 'Family Legacy' },
];

export default function Stats() {
  return (
    <section className="relative py-24 md:py-40 bg-soil overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(60,35,15,0.4)_0%,transparent_70%)]" />

      <div className="grain-overlay" aria-hidden="true" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 md:w-96 md:h-96 opacity-[0.35] pointer-events-none" aria-hidden="true" role="presentation">
        <LottiePlayer src={coffeeBreakLottie} loop autoplay />
      </div>

      <div className="container-wide relative z-10">
        <div className="text-center mb-16">
          <p className="section-label mb-4">By the Numbers</p>
          <h2 className="font-display italic text-parchment font-semibold" style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1 }}>
            Numbers That Matter
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center group relative">
              <AnimatedCounter
                end={stat.end}
                suffix={stat.suffix}
                duration={2.5}
                className="font-display text-stat text-gold font-bold block"
              />
              <p className="text-mist/50 text-xs uppercase tracking-[0.2em] font-body mt-2">
                {stat.label}
              </p>
              {stat.note && (
                <p className="text-mist/50 text-[11px] font-body mt-1 italic max-w-[180px] mx-auto leading-snug">
                  {stat.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
