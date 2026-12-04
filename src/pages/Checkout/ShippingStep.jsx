import AuthField from '../Auth/AuthField';
import styles from './Checkout.module.css';

/** Step 2: where the order is delivered. */
export default function ShippingStep({ values, onNext, onBack }) {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onNext({
      line: String(data.get('line')).trim(),
      city: String(data.get('city')).trim(),
      state: String(data.get('state')).trim(),
      pin: String(data.get('pin')).trim(),
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <AuthField
        label="Address"
        type="text"
        name="line"
        autoComplete="street-address"
        placeholder="House number, street, area"
        defaultValue={values.line}
        required
      />
      <div className={styles.pair}>
        <AuthField
          label="City"
          type="text"
          name="city"
          autoComplete="address-level2"
          placeholder="City"
          defaultValue={values.city}
          required
        />
        <AuthField
          label="State"
          type="text"
          name="state"
          autoComplete="address-level1"
          placeholder="State"
          defaultValue={values.state}
          required
        />
      </div>
      <AuthField
        label="PIN code"
        type="text"
        name="pin"
        autoComplete="postal-code"
        inputMode="numeric"
        placeholder="6-digit PIN code"
        pattern="[0-9]{6}"
        title="Enter a 6-digit PIN code"
        maxLength={6}
        defaultValue={values.pin}
        required
      />
      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={onBack}>
          Back
        </button>
        <button type="submit" className={styles.primary}>
          Next: Delivery method
        </button>
      </div>
    </form>
  );
}
