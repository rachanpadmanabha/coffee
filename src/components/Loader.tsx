import { useEffect, useState, useCallback } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { motion, AnimatePresence } from 'framer-motion';
import loaderLottie from '../assets/Recreating Shingo Suzuki\'s Coffee Loader.lottie';

interface LoaderProps {
  onComplete: () => void;
}

const COORG_LETTERS = ['C', 'O', 'O', 'R', 'G'];

export default function Loader({ onComplete }: LoaderProps) {
  const [visibleLetters, setVisibleLetters] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const skipLoader = useCallback(() => {
    setIsFading(true);
    localStorage.setItem('coorg-visited', 'true');
    setTimeout(onComplete, 600);
  }, [onComplete]);

  useEffect(() => {
    const hasVisited = localStorage.getItem('coorg-visited');
    if (hasVisited) {
      onComplete();
      return;
    }

    const letterInterval = setInterval(() => {
      setVisibleLetters((prev) => {
        if (prev >= COORG_LETTERS.length) {
          clearInterval(letterInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 350);

    const fadeTimer = setTimeout(() => {
      setIsFading(true);
      localStorage.setItem('coorg-visited', 'true');
      setTimeout(onComplete, 600);
    }, 2500);

    return () => {
      clearInterval(letterInterval);
      clearTimeout(fadeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFading && (
        <motion.div
          className="fixed inset-0 z-[10001] bg-soil flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-40 h-40 md:w-56 md:h-56 mb-8">
            <DotLottieReact src={loaderLottie} loop autoplay speed={1} />
          </div>

          <div className="flex gap-2 md:gap-4" aria-hidden="true">
            {COORG_LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                className="font-display text-5xl md:text-7xl text-parchment font-light tracking-[0.15em]"
                initial={{ opacity: 0, y: 20 }}
                animate={
                  i < visibleLetters
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <motion.p
            className="mt-6 text-mist/60 text-sm tracking-[0.3em] uppercase font-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: visibleLetters >= COORG_LETTERS.length ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            From Mist to Cup
          </motion.p>

          <button
            onClick={skipLoader}
            className="absolute bottom-8 right-8 text-mist/40 hover:text-mist/80 text-xs uppercase tracking-[0.2em] font-body transition-colors"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
