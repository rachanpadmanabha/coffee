import { motion } from 'framer-motion';
import { Leaf, Clock, MessageCircle, Lock } from 'lucide-react';

interface Props {
  name: string;
  setName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  address: string;
  setAddress: (v: string) => void;
  city: string;
  setCity: (v: string) => void;
  state: string;
  setState: (v: string) => void;
  pincode: string;
  setPincode: (v: string) => void;
  notes: string;
  setNotes: (v: string) => void;
  errors: { [key: string]: string };
  handleSubmit: () => void;
}

function FormField({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      <label className="block text-parchment/80 text-xs uppercase tracking-[0.2em] font-body font-medium mb-2">
        {label}
        {required && <span className="text-cherry ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs font-body mt-1.5" style={{ color: 'var(--color-cherry)' }}>
          {error}
        </p>
      )}
    </div>
  );
}

const TRUST_ITEMS = [
  { icon: <Leaf size={14} />, text: 'Single estate, Coorg' },
  { icon: <Clock size={14} />, text: 'Ships in 3 days' },
  { icon: <MessageCircle size={14} />, text: 'WhatsApp confirmation' },
];

const inputClass =
  'w-full font-body text-base rounded-sm transition-all duration-200 order-input';

export default function ContactForm({
  name,
  setName,
  phone,
  setPhone,
  email,
  setEmail,
  address,
  setAddress,
  city,
  setCity,
  state,
  setState,
  pincode,
  setPincode,
  notes,
  setNotes,
  errors,
  handleSubmit,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <h3 className="font-display italic text-xl text-parchment mb-6">
        Contact &amp; Delivery
      </h3>

      <FormField label="Full Name" required error={errors.name}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`${inputClass} ${errors.name ? 'order-input-error' : ''}`}
          placeholder="Your full name"
        />
      </FormField>

      <FormField label="Phone Number" required error={errors.phone}>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={`${inputClass} ${errors.phone ? 'order-input-error' : ''}`}
          placeholder="10-digit mobile number"
          maxLength={10}
        />
      </FormField>

      <FormField label="Email Address" required error={errors.email}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`${inputClass} ${errors.email ? 'order-input-error' : ''}`}
          placeholder="you@example.com"
        />
      </FormField>

      <div className="w-full h-px bg-parchment/10 my-6" />

      <FormField label="Delivery Address" required error={errors.address}>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={3}
          className={`${inputClass} resize-none ${errors.address ? 'order-input-error' : ''}`}
          placeholder="Full delivery address"
        />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <FormField label="City" required error={errors.city}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={`${inputClass} ${errors.city ? 'order-input-error' : ''}`}
            placeholder="City"
          />
        </FormField>

        <FormField label="State" required error={errors.state}>
          <input
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className={`${inputClass} ${errors.state ? 'order-input-error' : ''}`}
            placeholder="State"
          />
        </FormField>
      </div>

      <FormField label="Pincode" required error={errors.pincode}>
        <input
          type="text"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          className={`${inputClass} ${errors.pincode ? 'order-input-error' : ''}`}
          placeholder="6-digit pincode"
          maxLength={6}
        />
      </FormField>

      <div className="w-full h-px bg-parchment/10 my-6" />

      <FormField label="Special Instructions">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className={`${inputClass} resize-none`}
          placeholder="Gift wrapping? Any notes for us?"
        />
      </FormField>

      {/* Trust signals */}
      <div
        id="submit-section"
        className="mt-8"
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12,
            padding: 16,
            background: 'rgba(245,236,215,0.03)',
            border: '1px solid rgba(245,236,215,0.08)',
            borderRadius: 'var(--radius-sm)',
            marginBottom: 16,
          }}
        >
          {TRUST_ITEMS.map(({ icon, text }) => (
            <div
              key={text}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                color: 'var(--color-mist)',
                fontSize: 11,
                fontFamily: 'DM Sans',
                textAlign: 'center',
                letterSpacing: '0.02em',
              }}
            >
              <span style={{ color: 'var(--color-gold)' }}>{icon}</span>
              {text}
            </div>
          ))}
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          className="w-full font-body text-base font-semibold rounded-sm border-none cursor-pointer"
          style={{
            background: 'var(--color-cherry)',
            color: 'var(--color-parchment)',
            padding: '18px',
            letterSpacing: '0.05em',
          }}
        >
          Place Order via WhatsApp
        </motion.button>
        <p className="text-center text-xs font-body text-mist/50 mt-3">
          <Lock size={16} className="inline-block align-text-bottom mr-1" /> Your details are shared only with the farm. No spam, ever.
        </p>
      </div>
    </motion.div>
  );
}
