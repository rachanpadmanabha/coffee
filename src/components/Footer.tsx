import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Globe, ExternalLink } from 'lucide-react';
import LottiePlayer from './ui/LottiePlayer';
import coffeeLoveLottie from '../assets/Coffee love.lottie';

const FOOTER_LINKS = [
  { label: 'Origin', href: '#story' },
  { label: 'Journey', href: '#journey' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Process', href: '#process' },
  { label: 'Brew', href: '#brew' },
];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="relative bg-soil pt-24 pb-6 overflow-hidden">
      {/* Lottie steam behind closing line */}
      <div
        className="absolute top-8 left-1/2 -translate-x-1/2 w-72 h-72 md:w-80 md:h-80 opacity-[0.3] pointer-events-none"
        aria-hidden="true"
        role="presentation"
      >
        <LottiePlayer src={coffeeLoveLottie} loop autoplay />
      </div>

      <div className="container-wide relative z-10">
        {/* Closing statement */}
        <div className="text-center mb-16">
          <p className="text-gold text-[11px] uppercase tracking-[0.25em] font-body font-medium mb-6">
            The End of Every Journey
          </p>
          <h2 className="font-display italic text-parchment mb-8" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.2 }}>
            "Every cup begins with a seed, a slope,
            <br className="hidden md:block" />
            and six generations of patience."
          </h2>
          <motion.button
            onClick={() => navigate('/order')}
            className="inline-flex items-center gap-3 px-10 py-4 bg-cherry hover:bg-cherry/80 text-parchment rounded-full text-sm uppercase tracking-[0.2em] font-body font-semibold transition-colors duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Order a Bag
          </motion.button>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-parchment/15 mb-16" />

        {/* Three-column info row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Col 1: Logo + tagline */}
          <div>
            <a href="#" className="font-display text-3xl text-parchment tracking-[0.1em] font-light italic">
              Coorg
            </a>
            <p className="text-mist/60 text-sm font-body mt-2">From Mist to Cup</p>
          </div>

          {/* Col 2: Nav links */}
          <div>
            <h3 className="text-gold text-[11px] uppercase tracking-[0.25em] font-body font-medium mb-4">
              Navigate
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-mist/60 hover:text-parchment transition-colors text-sm font-body"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Location + social */}
          <div className="md:text-right">
            <h3 className="text-gold text-[11px] uppercase tracking-[0.25em] font-body font-medium mb-4">
              Location
            </h3>
            <div className="flex items-start gap-2 md:justify-end text-mist/60 text-sm font-body">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <p>
                Kodagu District, Karnataka
                <br />
                Western Ghats, India
                <br />
                Elevation: 1,000m+
              </p>
            </div>
            <div className="flex gap-4 mt-4 md:justify-end">
              <a href="#" className="text-mist/50 hover:text-gold transition-colors" aria-label="Website">
                <Globe size={20} />
              </a>
              <a href="#" className="text-mist/50 hover:text-gold transition-colors" aria-label="Shop">
                <ExternalLink size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-mist text-xs font-body opacity-60">
            &copy; 2026 Coorg Coffee Estate
          </p>
          <p className="text-mist text-xs font-body opacity-60">
            Grown at 1,000m. Roasted with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
