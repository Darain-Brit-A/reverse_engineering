import { useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { useCart } from '../../cart/CartContext';
import { getPricing } from '../../cart/pricing';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import CustomerStep from './CustomerStep';
import DeliveryStep from './DeliveryStep';
import ShippingStep from './ShippingStep';
import Stepper, { STEPS } from './Stepper';
import styles from './Checkout.module.css';

const STEP_TEXT = {
  1: 'Who is this order for?',
  2: 'Where should we deliver it?',
  3: 'How should it get to you?',
  4: 'This step is coming next.',
};

/**
 * /checkout: four numbered circles across the top (customer details, shipping address, delivery
 * method, and a 4th step still to come), the step's form on the left and the order summary on the right.
 * Nothing is sent anywhere yet: the answers are only kept while this page is open.
 */
export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, promoCode } = useCart();
  const [step, setStep] = useState(1);
  const [customer, setCustomer] = useState({ fullName: user?.name ?? '', email: user?.email ?? '', phone: '' });
  const [address, setAddress] = useState({ line: '', city: '', state: '', pin: '' });
  const [deliveryId, setDeliveryId] = useState('standard');
  const headingRef = useRef(null);
  const firstRender = useRef(true);

  // On every step change, scroll to the top and move focus to the step heading (for screen readers).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  // Nothing to check out.
  if (items.length === 0) return <Navigate to="/cart" replace />;

  const { subtotal } = getPricing(items, promoCode);
  const current = STEPS.find((item) => item.number === step);

  return (
    <section className={styles.page} aria-labelledby="checkout-title">
      <h1 id="checkout-title" className={styles.title}>
        Checkout
      </h1>

      <Stepper current={step} onSelect={setStep} />

      <div className={styles.layout}>
        <div className={styles.card}>
          <h2 ref={headingRef} tabIndex={-1} className={styles.cardTitle}>
            {current.label}
          </h2>
          <p className={styles.cardText}>{STEP_TEXT[step]}</p>

          {step === 1 && (
            <CustomerStep
              values={customer}
              onNext={(values) => {
                setCustomer(values);
                setStep(2);
              }}
            />
          )}
          {step === 2 && (
            <ShippingStep
              values={address}
              onBack={() => setStep(1)}
              onNext={(values) => {
                setAddress(values);
                setStep(3);
              }}
            />
          )}
          {step === 3 && (
            <DeliveryStep
              deliveryId={deliveryId}
              subtotal={subtotal}
              onChange={setDeliveryId}
              onBack={() => setStep(2)}
              onNext={() => setStep(4)}
            />
          )}
          {step === 4 && (
            <div className={styles.actions}>
              <button type="button" className={styles.secondary} onClick={() => setStep(3)}>
                Back
              </button>
            </div>
          )}
        </div>

        <OrderSummary showItems deliveryId={deliveryId} />
      </div>
    </section>
  );
}
