import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import useOrderForm from '../hooks/useOrderForm';
import OrderNav from '../components/order/OrderNav';
import OrderHero from '../components/order/OrderHero';
import ProductSelector from '../components/order/ProductSelector';
import ContactForm from '../components/order/ContactForm';
import OrderSummary from '../components/order/OrderSummary';
import OrderSuccess from '../components/order/OrderSuccess';
import MobileStickyBar from '../components/order/MobileStickyBar';

export default function OrderPage() {
  const form = useOrderForm();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (form.submitted) {
    return (
      <div className="min-h-screen bg-soil pt-14">
        <OrderNav />
        <OrderSuccess onReset={form.resetForm} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-soil pt-14">
      <OrderNav />
      <OrderHero />

      <section className="px-6 lg:px-16 xl:px-24 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left - Product Selection (sticky on desktop) */}
          <div className="lg:sticky lg:top-20 space-y-6">
            <ProductSelector
              bagSize={form.bagSize}
              setBagSize={form.setBagSize}
              roast={form.roast}
              setRoast={form.setRoast}
              roastDescription={form.roastDescription}
              grind={form.grind}
              setGrind={form.setGrind}
              qty={form.qty}
              setQty={form.setQty}
            />

            <OrderSummary
              bagSize={form.bagSize}
              roast={form.roast}
              grind={form.grind}
              qty={form.qty}
              subtotal={form.subtotal}
              shipping={form.shipping}
              total={form.total}
            />
          </div>

          {/* Right - Contact & Delivery (natural scroll) */}
          <div className="space-y-6">
            <ContactForm
              name={form.name}
              setName={form.setName}
              phone={form.phone}
              setPhone={form.setPhone}
              email={form.email}
              setEmail={form.setEmail}
              address={form.address}
              setAddress={form.setAddress}
              city={form.city}
              setCity={form.setCity}
              state={form.state}
              setState={form.setState}
              pincode={form.pincode}
              setPincode={form.setPincode}
              notes={form.notes}
              setNotes={form.setNotes}
              errors={form.errors}
              handleSubmit={form.handleSubmit}
            />
          </div>
        </div>
      </section>

      <AnimatePresence>
        <MobileStickyBar
          bagSize={form.bagSize}
          total={form.total}
          visible={!form.submitted}
        />
      </AnimatePresence>
    </div>
  );
}
