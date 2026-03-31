import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lightbox from './ui/Lightbox';
import { useReducedMotion } from '../hooks/useReducedMotion';

import coffe1 from '../assets/coffe1.png';
import coffee2 from '../assets/coffee2.png';
import coffee3 from '../assets/coffee3.png';
import coffee5 from '../assets/coffee5.png';
import coffee8 from '../assets/coffee8.png';
import ergf from '../assets/ergf.png';
import fawef from '../assets/fawef.png';
import ljhbwlrgfb from '../assets/ljhbwlrgfb.png';
import ljknr from '../assets/ljknr.png';
import offwe84 from '../assets/offwe84.png';
import stehes from '../assets/stehes.png';
import weth from '../assets/weth.png';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IMAGES = [
  { src: coffee3, alt: 'Golden sunrise over the misty Western Ghats mountain range', span: 'row-span-2' },
  { src: coffee8, alt: 'Farmer hand-picking ripe coffee cherries from the bush', span: '' },
  { src: ljhbwlrgfb, alt: 'Close-up of glossy red coffee cherries on the branch', span: '' },
  { src: stehes, alt: 'Woven basket overflowing with freshly harvested coffee cherries', span: 'row-span-2' },
  { src: coffe1, alt: 'Freshly roasted coffee beans in rich dark brown tones', span: '' },
  { src: offwe84, alt: 'Hands sorting bright red coffee cherries in a wooden frame', span: '' },
  { src: coffee2, alt: 'Multicolored coffee cherries against a dark background', span: 'row-span-2' },
  { src: fawef, alt: 'Brass measuring scoop filled with roasted coffee beans on dark wood', span: '' },
  { src: ergf, alt: 'Pile of sun-dried parchment coffee beans on wooden surface', span: '' },
  { src: coffee5, alt: 'Vintage brass coffee roasting machine with beans inside', span: '' },
  { src: ljknr, alt: 'Ground coffee on a spoon with aromatic steam rising', span: '' },
  { src: weth, alt: 'Weathered hands presenting a basket of ripe coffee cherries', span: 'row-span-2' },
];

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.gallery-item', {
        start: 'top 85%',
        onEnter: (elements) => {
          gsap.from(elements, {
            opacity: 0,
            y: 40,
            scale: 0.95,
            stagger: 0.08,
            duration: 0.8,
            ease: 'power3.out',
          });
        },
        once: true,
      });
    }, gridRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const openLightbox = useCallback((index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  }, []);

  return (
    <section id="gallery" className="py-24 md:py-40 bg-soil">
      <div className="container-wide">
        <div className="text-center mb-16 md:mb-24">
          <p className="section-label mb-4">Gallery</p>
          <h2 className="font-display italic text-display-lg text-parchment">
            The Farm in Photos
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:-mx-12"
        >
          {GALLERY_IMAGES.map((img, i) => (
            <button
              key={i}
              className={`gallery-item group relative overflow-hidden rounded-md ${img.span} aspect-square`}
              style={{ contain: 'layout' }}
              onClick={() => openLightbox(i)}
              aria-label={`View: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-soil/0 group-hover:bg-soil/50 transition-colors duration-500 flex items-end p-4">
                <p className="text-parchment text-sm font-body opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                  {img.alt}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        images={GALLERY_IMAGES}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setCurrentIndex}
      />
    </section>
  );
}
