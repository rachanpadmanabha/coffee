import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  decimals?: number;
}

export default function AnimatedCounter({
  end,
  duration = 2,
  suffix = '',
  prefix = '',
  className = '',
  decimals = 0,
}: AnimatedCounterProps) {
  const countRef = useRef<HTMLSpanElement>(null);
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.3, once: true });
  const prefersReduced = useReducedMotion();
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || !countRef.current || hasAnimated.current) return;
    hasAnimated.current = true;

    if (prefersReduced) {
      countRef.current.textContent = `${prefix}${end.toFixed(decimals)}${suffix}`;
      return;
    }

    const counter = { val: 0 };
    gsap.to(counter, {
      val: end,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        if (countRef.current) {
          countRef.current.textContent = `${prefix}${counter.val.toFixed(decimals)}${suffix}`;
        }
      },
    });
  }, [isInView, end, duration, suffix, prefix, decimals, prefersReduced]);

  return (
    <div ref={ref}>
      <span ref={countRef} className={className}>
        {prefix}0{suffix}
      </span>
    </div>
  );
}
