import { useState, useCallback, useMemo } from 'react';

export type BagSize = '250g' | '500g' | '1kg';
export type RoastLevel = 'Light' | 'Medium' | 'Dark';
export type GrindType = 'Whole Bean' | 'Filter Grind' | 'Espresso Grind' | 'French Press';

const BAG_PRICES: Record<BagSize, number> = {
  '250g': 450,
  '500g': 850,
  '1kg': 1600,
};

const ROAST_DESCRIPTIONS: Record<RoastLevel, string> = {
  Light: 'Bright and fruity — highlights the citrus and florals',
  Medium: 'Balanced and complex — the Coorg sweet spot',
  Dark: 'Bold and smoky — full chocolate and spice body',
};

interface FormErrors {
  [key: string]: string;
}

export default function useOrderForm() {
  const [bagSize, setBagSize] = useState<BagSize>('250g');
  const [roast, setRoast] = useState<RoastLevel>('Medium');
  const [grind, setGrind] = useState<GrindType>('Whole Bean');
  const [qty, setQty] = useState(1);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const subtotal = useMemo(() => BAG_PRICES[bagSize] * qty, [bagSize, qty]);
  const shipping = useMemo(() => (subtotal >= 500 ? 0 : 80), [subtotal]);
  const total = useMemo(() => subtotal + shipping, [subtotal, shipping]);
  const roastDescription = useMemo(() => ROAST_DESCRIPTIONS[roast], [roast]);

  const isValid = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!name.trim()) newErrors.name = 'Name is required';
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!address.trim()) newErrors.address = 'Delivery address is required';
    if (!city.trim()) newErrors.city = 'City is required';
    if (!state.trim()) newErrors.state = 'State is required';
    if (!pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(pincode.trim())) {
      newErrors.pincode = 'Enter a valid 6-digit pincode';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, phone, email, address, city, state, pincode]);

  const handleSubmit = useCallback(() => {
    if (!isValid()) return;

    const message = encodeURIComponent(
      `🌿 New Order — Coorg Coffee Estate\n\nProduct: Estate Blend\nSize: ${bagSize} × ${qty}\nRoast: ${roast}\nGrind: ${grind}\n\nCustomer: ${name.trim()}\nPhone: ${phone.trim()}\nEmail: ${email.trim()}\n\nDelivery:\n${address.trim()}\n${city.trim()}, ${state.trim()} — ${pincode.trim()}\n${notes.trim() ? `\nNotes: ${notes.trim()}` : ''}\n\nOrder Total: ₹${total} ${shipping === 0 ? '(Free shipping)' : '(+ ₹80 shipping)'}`
    );

    window.open(`https://wa.me/91XXXXXXXXXX?text=${message}`, '_blank');
    setSubmitted(true);
  }, [isValid, bagSize, qty, roast, grind, name, phone, email, address, city, state, pincode, notes, total, shipping]);

  const resetForm = useCallback(() => {
    setBagSize('250g');
    setRoast('Medium');
    setGrind('Whole Bean');
    setQty(1);
    setName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setCity('');
    setState('');
    setPincode('');
    setNotes('');
    setErrors({});
    setSubmitted(false);
  }, []);

  return {
    bagSize, setBagSize,
    roast, setRoast,
    roastDescription,
    grind, setGrind,
    qty, setQty,
    name, setName,
    phone, setPhone,
    email, setEmail,
    address, setAddress,
    city, setCity,
    state, setState,
    pincode, setPincode,
    notes, setNotes,
    subtotal,
    shipping,
    total,
    errors,
    isValid,
    handleSubmit,
    submitted, setSubmitted,
    resetForm,
  };
}
