import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowLeft, RefreshCw } from 'lucide-react';

interface Props {
  onReset: () => void;
}

export default function OrderSuccess({ onReset }: Props) {
  const navigate = useNavigate();

  return (
    <motion.div
      className="min-h-[60vh] flex items-center justify-center px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-center max-w-lg">
        <motion.div
          className="flex justify-center mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <CheckCircle size={72} className="text-leaf" strokeWidth={1.5} />
        </motion.div>

        <h2
          className="font-display italic text-parchment mb-4"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.2 }}
        >
          Order Sent!
        </h2>

        <p className="text-mist text-base font-body mb-8 leading-relaxed">
          We've received your enquiry on WhatsApp.
          <br />
          Expect a confirmation from us within a few hours.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <div className="glass-card rounded-lg px-6 py-4 text-center">
            <p className="text-xs text-mist/50 uppercase tracking-[0.2em] font-body mb-1">
              Expected Dispatch
            </p>
            <p className="text-parchment text-sm font-body font-medium">
              Within 3 business days
            </p>
          </div>
          <div className="glass-card rounded-lg px-6 py-4 text-center">
            <p className="text-xs text-mist/50 uppercase tracking-[0.2em] font-body mb-1">
              Ships From
            </p>
            <p className="text-parchment text-sm font-body font-medium">
              Kodagu, Karnataka
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm font-body text-sm font-semibold transition-colors"
            style={{
              background: 'var(--color-cherry)',
              color: 'var(--color-parchment)',
            }}
          >
            <ArrowLeft size={16} />
            Back to the Farm
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onReset}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm font-body text-sm font-semibold transition-colors"
            style={{
              background: 'transparent',
              color: 'var(--color-parchment)',
              border: '1px solid rgba(245,236,215,0.3)',
            }}
          >
            <RefreshCw size={16} />
            Place Another Order
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
