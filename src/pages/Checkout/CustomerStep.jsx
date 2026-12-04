import AuthField from '../Auth/AuthField';
import styles from './Checkout.module.css';

/** Step 1: full name, email address and phone number. */
export default function CustomerStep({ values, onNext }) {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onNext({
      fullName: String(data.get('fullName')).trim(),
      email: String(data.get('email')).trim(),
      phone: String(data.get('phone')).trim(),
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <AuthField
        label="Full name"
        type="text"
        name="fullName"
        autoComplete="name"
        placeholder="Your full name"
        defaultValue={values.fullName}
        required
      />
      <AuthField
        label="Email address"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@domain.com"
        defaultValue={values.email}
        required
      />
      <AuthField
        label="Phone number"
        type="tel"
        name="phone"
        autoComplete="tel-national"
        inputMode="numeric"
        placeholder="10-digit mobile number"
        pattern="[0-9]{10}"
        title="Enter a 10-digit mobile number"
        maxLength={10}
        defaultValue={values.phone}
        required
      />
      <div className={styles.actions}>
        <button type="submit" className={styles.primary}>
          Next: Shipping address
        </button>
      </div>
    </form>
  );
}
