import { motion } from 'framer-motion';
import type { BagSize, RoastLevel, GrindType } from '../../hooks/useOrderForm';

interface Props {
  bagSize: BagSize;
  roast: RoastLevel;
  grind: GrindType;
  qty: number;
  subtotal: number;
  shipping: number;
  total: number;
}

export default function OrderSummary({
  bagSize,
  roast,
  grind,
  qty,
  subtotal,
  shipping,
  total,
}: Props) {
  return (
    <div className="glass-card rounded-xl p-6 mt-8 lg:mt-6">
      <h3 className="text-parchment/80 text-xs uppercase tracking-[0.2em] font-body font-medium mb-4">
        Order Summary
      </h3>

      <p className="text-parchment text-sm font-body mb-4">
        Estate Blend &middot; {bagSize} &middot; {roast} &middot; {grind} &times; {qty}
      </p>

      <div className="w-full h-px bg-parchment/10 mb-3" />

      <div className="flex justify-between text-sm font-body mb-2">
        <span className="text-mist/70">Subtotal</span>
        <span className="text-parchment">₹{subtotal.toLocaleString('en-IN')}</span>
      </div>

      <div className="flex justify-between text-sm font-body mb-3">
        <span className="text-mist/70">Shipping</span>
        <span className="text-parchment">
          {shipping === 0 ? (
            <span className="text-leaf">Free</span>
          ) : (
            `+ ₹${shipping}`
          )}
        </span>
      </div>

      {shipping > 0 && (
        <p className="text-xs font-body text-mist/40 mb-3">
          Free shipping on orders above ₹500
        </p>
      )}

      <div className="w-full h-px bg-parchment/10 mb-3" />

      <motion.div
        layout
        className="flex justify-between font-body font-semibold"
      >
        <span className="text-parchment">Total</span>
        <span className="text-gold text-lg">₹{total.toLocaleString('en-IN')}</span>
      </motion.div>
    </div>
  );
}
