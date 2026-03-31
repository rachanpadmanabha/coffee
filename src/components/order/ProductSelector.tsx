import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import type { BagSize, RoastLevel, GrindType } from '../../hooks/useOrderForm';
import beansImg from '../../assets/fawef.png';

const BAG_OPTIONS: { size: BagSize; price: number }[] = [
  { size: '250g', price: 450 },
  { size: '500g', price: 850 },
  { size: '1kg', price: 1600 },
];

const ROAST_OPTIONS: RoastLevel[] = ['Light', 'Medium', 'Dark'];

const GRIND_OPTIONS: GrindType[] = [
  'Whole Bean',
  'Filter Grind',
  'Espresso Grind',
  'French Press',
];

function getGrindHint(roast: RoastLevel, grind: GrindType): string | null {
  if (roast === 'Light' && grind === 'Espresso Grind')
    return 'Light roast as espresso can taste sour - Medium works better.';
  if (roast === 'Dark' && grind === 'Filter Grind')
    return 'Dark roast filter can be quite heavy - try Medium for balance.';
  return null;
}

interface Props {
  bagSize: BagSize;
  setBagSize: (s: BagSize) => void;
  roast: RoastLevel;
  setRoast: (r: RoastLevel) => void;
  roastDescription: string;
  grind: GrindType;
  setGrind: (g: GrindType) => void;
  qty: number;
  setQty: React.Dispatch<React.SetStateAction<number>>;
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="px-5 py-3 rounded-sm text-sm font-body font-medium transition-colors duration-200"
      style={{
        background: selected ? 'var(--color-cherry)' : 'transparent',
        color: 'var(--color-parchment)',
        border: selected
          ? '1px solid var(--color-cherry)'
          : '1px solid rgba(245,236,215,0.25)',
      }}
      onMouseEnter={(e) => {
        if (!selected) {
          (e.currentTarget as HTMLElement).style.borderColor =
            'rgba(245,236,215,0.8)';
        }
      }}
      onMouseLeave={(e) => {
        if (!selected) {
          (e.currentTarget as HTMLElement).style.borderColor =
            'rgba(245,236,215,0.25)';
        }
      }}
    >
      {children}
    </motion.button>
  );
}

export default function ProductSelector({
  bagSize,
  setBagSize,
  roast,
  setRoast,
  roastDescription,
  grind,
  setGrind,
  qty,
  setQty,
}: Props) {
  const hint = getGrindHint(roast, grind);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Product Card */}
      <div className="glass-card rounded-xl overflow-hidden mb-8">
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={beansImg}
            alt="Coorg Estate Blend - brass scoop with roasted beans"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
        <div className="p-6">
          <p className="text-gold text-[11px] uppercase tracking-[0.25em] font-body font-medium mb-2">
            Single Origin Arabica
          </p>
          <h2 className="font-display italic text-2xl md:text-3xl text-parchment mb-3">
            Coorg Estate Blend
          </h2>
          <p className="text-mist/70 text-sm font-body mb-1">
            Dark Chocolate &middot; Black Pepper &middot; Wild Cardamom
          </p>
          <p className="text-mist/50 text-xs font-body">
            Kodagu, Karnataka &middot; 1,050m
          </p>
        </div>
      </div>

      {/* Bag Size */}
      <div className="mb-6">
        <p className="text-parchment/80 text-xs uppercase tracking-[0.2em] font-body font-medium mb-3">
          Bag Size
        </p>
        <div className="flex flex-wrap gap-2">
          {BAG_OPTIONS.map((opt) => (
            <Chip
              key={opt.size}
              selected={bagSize === opt.size}
              onClick={() => setBagSize(opt.size)}
            >
              {opt.size} - ₹{opt.price}
            </Chip>
          ))}
        </div>
      </div>

      {/* Roast Level */}
      <div className="mb-6">
        <p className="text-parchment/80 text-xs uppercase tracking-[0.2em] font-body font-medium mb-3">
          Roast Level
        </p>
        <div className="flex flex-wrap gap-2">
          {ROAST_OPTIONS.map((r) => (
            <Chip key={r} selected={roast === r} onClick={() => setRoast(r)}>
              {r}
            </Chip>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={roast}
            className="text-mist/60 text-sm font-body italic mt-3"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
          >
            {roastDescription}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Grind */}
      <div className="mb-6">
        <p className="text-parchment/80 text-xs uppercase tracking-[0.2em] font-body font-medium mb-3">
          Grind
        </p>
        <div className="grid grid-cols-2 gap-2">
          {GRIND_OPTIONS.map((g) => (
            <Chip key={g} selected={grind === g} onClick={() => setGrind(g)}>
              {g}
            </Chip>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {hint && (
            <motion.p
              key={hint}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                fontSize: 12,
                color: 'var(--color-mist)',
                fontStyle: 'italic',
                fontFamily: 'DM Sans',
                marginTop: 6,
              }}
            >
              <Lightbulb size={16} className="inline-block align-text-bottom mr-1" /> {hint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Quantity */}
      <div className="mb-6">
        <p className="text-parchment/80 text-xs uppercase tracking-[0.2em] font-body font-medium mb-3">
          Quantity
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setQty((q: number) => Math.max(1, q - 1))}
            className="w-10 h-10 rounded-full flex items-center justify-center text-parchment text-lg font-body font-medium transition-colors duration-200"
            style={{
              border: '1px solid var(--color-cherry)',
              background: 'transparent',
            }}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="text-parchment text-lg font-body font-semibold min-w-[2ch] text-center">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q: number) => Math.min(10, q + 1))}
            className="w-10 h-10 rounded-full flex items-center justify-center text-parchment text-lg font-body font-medium transition-colors duration-200"
            style={{
              border: '1px solid var(--color-cherry)',
              background: 'transparent',
            }}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        {qty >= 5 && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              fontSize: 12,
              color: 'var(--color-gold)',
              fontFamily: 'DM Sans',
              marginTop: 6,
            }}
          >
            Bulk order? Message us directly for custom pricing.
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
