import { motion } from 'framer-motion';
import type { BagSize } from '../../hooks/useOrderForm';

interface Props {
  bagSize: BagSize;
  total: number;
  visible: boolean;
}

export default function MobileStickyBar({ bagSize, total, visible }: Props) {
  if (!visible) return null;

  const scrollToSubmit = () => {
    document.getElementById('submit-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-[999] lg:hidden"
      style={{ background: 'var(--color-bark)' }}
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      exit={{ y: 80 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-t border-white/10">
        <div className="flex-1 min-w-0">
          <p className="text-parchment text-sm font-body truncate">
            Estate Blend &middot; {bagSize}
          </p>
          <p className="text-gold text-sm font-body font-semibold">
            ₹{total.toLocaleString('en-IN')}
          </p>
        </div>
        <button
          onClick={scrollToSubmit}
          className="ml-3 px-5 py-2.5 rounded-sm font-body text-sm font-semibold flex-shrink-0"
          style={{
            background: 'var(--color-cherry)',
            color: 'var(--color-parchment)',
          }}
        >
          Place Order →
        </button>
      </div>
    </motion.div>
  );
}
