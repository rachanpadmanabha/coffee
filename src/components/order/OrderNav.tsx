import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function OrderNav() {
  const navigate = useNavigate();

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 lg:px-8"
      style={{
        zIndex: 50,
        height: 56,
        background: 'rgba(28,18,8,0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        onClick={() => navigate('/')}
        className="font-display text-parchment tracking-[0.1em] font-light"
        style={{ fontSize: 20 }}
      >
        COORG
      </button>

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm"
        style={{ color: 'var(--color-mist)', fontFamily: 'DM Sans' }}
      >
        <ArrowLeft size={14} />
        Back to the farm
      </button>
    </motion.nav>
  );
}
