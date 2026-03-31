import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

import coffee4 from '../assets/coffee4.png';
import coffee178o from '../assets/coffee178o.png';
import uhluhwrg from '../assets/uhluhwrg.png';
import weth from '../assets/weth.png';

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    label: 'Geography',
    title: "Coorg — India's\nCoffee Capital",
    body: "Nestled in the Western Ghats of Karnataka, Kodagu — known as Coorg — is where Indian coffee was born. At elevations between 900 and 1,200 metres, shrouded in monsoon mist for half the year, these ancient hills produce some of the world's most complex shade-grown Arabica and robust Robusta.",
    image: uhluhwrg,
    alt: 'Shade-grown coffee plantation with sunlight filtering through tall trees in Coorg',
    accent: 'text-leaf',
  },
  {
    label: 'The Farm',
    title: '2 Acres. 4 Seasons.\nOne Family.',
    body: "Our estate sits at 1,050 metres, surrounded by silver oak and rosewood canopy. Six generations have tended these slopes — reading the soil, listening to the monsoon, hand-picking every cherry at peak ripeness. No machines. No shortcuts. Just the kind of patience that runs in the bloodline.",
    image: coffee4,
    alt: 'Aerial view of a traditional Coorg coffee estate house nestled among plantation trees',
    accent: 'text-gold',
  },
  {
    label: 'Varietals',
    title: 'Why Coorg Coffee\nis Different',
    body: "Shade-grown under native canopy. Monsoon-washed by 2,500mm of annual rain. Slow-ripened at altitude. The result is a cup that carries notes of dark chocolate, black pepper, and wild cardamom — earthy yet refined, heavy-bodied with a clean, lingering finish that speaks of its terroir.",
    image: coffee178o,
    alt: 'Ripe red and green coffee cherries growing on a branch in Coorg plantation',
    accent: 'text-cherry',
  },
  {
    label: 'Legacy',
    title: null,
    stats: [
      { value: '1,000m', label: 'Altitude' },
      { value: '2,500mm', label: 'Annual Rainfall' },
      { value: '6th', label: 'Generation' },
      { value: '150+', label: 'Years of Growing' },
    ],
    image: weth,
    alt: 'Weathered hands cradling a basket of freshly harvested red coffee cherries',
    accent: 'text-parchment',
  },
];

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !trackRef.current) return;

    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.story-panel');
      const totalWidth = trackRef.current!.scrollWidth - window.innerWidth;

      gsap.to(trackRef.current, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1.5,
          end: () => `+=${totalWidth}`,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.width = `${self.progress * 100}%`;
            }
          },
        },
      });

      panels.forEach((panel) => {
        gsap.from(panel.querySelectorAll('.story-reveal'), {
          opacity: 0,
          y: 40,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: panel,
            containerAnimation: gsap.getById?.('storyScroll') || undefined,
            start: 'left 80%',
            toggleActions: 'play none none none',
          },
        });
      });
    });

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section ref={sectionRef} id="story" className="relative bg-soil overflow-hidden">
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[999] pointer-events-none md:block hidden">
        <div
          ref={progressRef}
          className="h-full bg-gold/60 transition-none"
          style={{ width: 0 }}
        />
      </div>

      <div
        ref={trackRef}
        className="flex flex-col md:flex-row md:flex-nowrap min-h-screen"
      >
        {PANELS.map((panel, i) => (
          <div
            key={i}
            className="story-panel flex-shrink-0 w-full md:w-screen min-h-screen flex items-center"
          >
            <div className="container-wide w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center py-20 md:py-0">
              <div className={`order-2 ${i % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                <p className={`story-reveal section-label mb-4 ${panel.accent}`}>
                  {panel.label}
                </p>

                {panel.title && (
                  <h2 className="story-reveal font-display italic text-display-md text-parchment mb-6 whitespace-pre-line">
                    {panel.title}
                  </h2>
                )}

                {panel.body && (
                  <p className="story-reveal text-parchment text-lg leading-relaxed max-w-lg font-body">
                    {panel.body}
                  </p>
                )}

                {panel.stats && (
                  <div className="grid grid-cols-2 gap-x-6 gap-y-10 mt-4">
                    {panel.stats.map((stat) => (
                      <div key={stat.label} className="story-reveal">
                        <p className="font-display text-3xl md:text-4xl text-gold/80 font-bold leading-none tracking-tight">
                          {stat.value}
                        </p>
                        <p className="text-mist/50 text-xs uppercase tracking-[0.2em] font-body mt-2">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className={`order-1 ${i % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}
              >
                <div className="story-reveal relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-lg">
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
