import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sprout, Leaf, Cherry, Droplets, Sun, Scale, Coffee } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

import hwlrkhgl from '../assets/hwlrkhgl.png';
import coffee178o from '../assets/coffee178o.png';
import coffee8 from '../assets/coffee8.png';
import coffee7 from '../assets/coffee7.png';
import coffee6 from '../assets/coffee6.png';
import erg from '../assets/erg.png';
import fwefwrf from '../assets/fwefwrf.png';

gsap.registerPlugin(ScrollTrigger);

const StageIcon = ({ icon: Icon }: { icon: LucideIcon }) => (
  <div style={{
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: '1px solid rgba(201,146,42,0.35)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--color-soil, #1C1208)',
    flexShrink: 0,
    position: 'relative',
  }}>
    <div style={{
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: 'rgba(201,146,42,0.08)',
    }} />
    <Icon size={20} color="var(--color-gold)" style={{ position: 'relative' }} />
  </div>
);

const STAGES = [
  {
    number: '01',
    season: 'Jan – Mar',
    title: 'Planting & Nursery',
    description:
      'Seeds from the finest cherries are germinated in shaded nursery beds. Over 8–10 months, the saplings develop under careful watch - watered by hand, shielded from direct sun, hardened for the slopes ahead.',
    image: hwlrkhgl,
    alt: 'Green coffee seedlings in nursery beds ready for planting on the Coorg estate',
    icon: Sprout,
  },
  {
    number: '02',
    season: 'Apr – Sep',
    title: 'Growing & Shade Canopy',
    description:
      'Young plants join the canopy of silver oak and rosewood. The monsoon arrives - 2,500mm of rain drenching the slopes. The shade trees regulate temperature and moisture, while pepper vines climb alongside, a companion crop perfuming the air with spice.',
    image: coffee178o,
    alt: 'Coffee cherries growing under shade canopy, both red ripe and green on the branch',
    icon: Leaf,
  },
  {
    number: '03',
    season: 'Nov – Jan',
    title: 'The Harvest',
    description:
      'Every cherry is hand-picked at peak ripeness - only the deep crimson ones make the cut. Our pickers work the slopes with woven baskets, selecting each fruit individually. One tree yields about 2–3 kilograms of cherries, enough for just 400 grams of roasted coffee.',
    image: coffee8,
    alt: 'Experienced hands carefully picking ripe red coffee cherries from the branch',
    icon: Cherry,
  },
  {
    number: '04',
    season: 'Within 24 Hours',
    title: 'Pulping & Wet Process',
    description:
      'Within hours of harvest, cherries pass through the pulper - a mechanical process that separates the fruit from the bean. The beans are then fermented in water tanks for 24–36 hours, breaking down the mucilage and developing the signature clean acidity of washed Coorg coffee.',
    image: coffee7,
    alt: 'Green coffee beans submerged in water during the wet washing process',
    icon: Droplets,
  },
  {
    number: '05',
    season: '2 – 3 Weeks',
    title: 'Sun Drying',
    description:
      'Washed beans are spread on raised drying beds under the Coorg sun. Workers rake them every few hours, ensuring even drying. Over two to three weeks, the moisture content drops from 60% to a precise 11–12% - the sweet spot for storage and flavour preservation.',
    image: coffee6,
    alt: 'Parchment coffee beans laid out on sun-drying beds under clear blue sky',
    icon: Sun,
  },
  {
    number: '06',
    season: 'Pre-Export',
    title: 'Milling & Grading',
    description:
      'The dried parchment is hulled to reveal the green bean within. Gravity tables, screens, and trained eyes sort by size, density, and defect count. Only AA-grade beans - the largest, densest, most uniform - earn the estate mark.',
    image: erg,
    alt: 'Precision coffee grading and milling machine in warm brass and iron',
    icon: Scale,
  },
  {
    number: '07',
    season: 'Your Cup',
    title: 'Roasting & Brewing',
    description:
      'Green beans enter the drum roaster at 200°C. Over 12–14 minutes, Maillard reactions transform raw potential into dark chocolate, black pepper, and wild cardamom. The first crack signals medium roast; we pull just past it - the Coorg sweet spot.',
    image: fwefwrf,
    alt: 'A steaming cup of freshly brewed Coorg coffee with rich crema, surrounded by beans',
    icon: Coffee,
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.journey-stage').forEach((stage) => {
        const elements = stage.querySelectorAll('.journey-reveal');
        gsap.from(elements, {
          opacity: 0,
          y: 60,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stage,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        });
      });

      gsap.to('.journey-line-fill', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
          end: 'bottom 80%',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section ref={sectionRef} id="journey" className="relative py-24 md:py-40 bg-soil">
      <div className="container-wide">
        <div className="text-center mb-20 md:mb-32">
          <p className="section-label mb-4">The Process</p>
          <h2 className="font-display italic text-display-lg text-parchment">
            Seed to Cherry to Cup
          </h2>
          <p className="text-parchment/90 text-lg mt-4 max-w-xl mx-auto leading-relaxed font-body">
            Seven stages. Months of patience. Every step shaped by hands that
            have known these hills for generations.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10">
            <div className="journey-line-fill absolute inset-0 w-full bg-gradient-to-b from-gold/60 via-cherry to-gold/60 origin-top scale-y-0" />
          </div>

          <div className="space-y-16 md:space-y-32">
            {STAGES.map((stage, i) => {
              const isEven = i % 2 === 0;
              return (
                <div
                  key={stage.number}
                  className="journey-stage relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center pl-12 md:pl-0"
                >
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 z-10">
                    <StageIcon icon={stage.icon} />
                  </div>

                  <div
                    className={`journey-reveal ${
                      isEven ? 'md:order-1 md:text-right md:pr-16' : 'md:order-2 md:pl-16'
                    }`}
                  >
                    <span className="font-display text-stat text-white/[0.04] font-bold absolute -top-4 md:-top-8 pointer-events-none select-none" aria-hidden="true">
                      {stage.number}
                    </span>
                    <p className="section-label mb-2">{stage.season}</p>
                    <h3 className="font-display italic text-display-md text-parchment mb-4">
                      {stage.title}
                    </h3>
                    <p className="text-parchment text-lg leading-relaxed max-w-md inline-block font-body">
                      {stage.description}
                    </p>
                  </div>

                  <div
                    className={`journey-reveal ${
                      isEven ? 'md:order-2 md:pl-16' : 'md:order-1 md:pr-16'
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                      <img
                        src={stage.image}
                        alt={stage.alt}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-16 md:mt-24">
            <a
              href="#process"
              className="text-gold text-sm font-body hover:underline transition-all duration-300"
            >
              See how we process it &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
