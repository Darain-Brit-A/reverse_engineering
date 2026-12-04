import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import AuthField from './AuthField';
import AuthLayout from './AuthLayout';
import styles from './Auth.module.css';

/** /create-account: a name, an email and a password. The name then shows in the navbar (demo login, see AuthContext). */
export default function CreateAccountPage() {
  const { user, createAccount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const destination = from && !['/login', '/create-account'].includes(from) ? from : '/';

  if (user) return <Navigate to={destination} replace />;

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    createAccount(String(data.get('name')), String(data.get('email')));
    navigate(destination, { replace: true });
  }

  return (
    <AuthLayout
      title="Create account"
      subtitle="Join nexora to save your wishlist and track every order."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" state={location.state} className={styles.link}>
            Sign in
          </Link>
        </>
      }
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <AuthField label="Full name" type="text" name="name" autoComplete="name" placeholder="Your name" required />
        <AuthField label="Email" type="email" name="email" autoComplete="email" placeholder="you@domain.com" required />
        <AuthField
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="At least 6 characters"
          minLength={6}
          required
        />
        <button type="submit" className={styles.submit}>
          Create account
        </button>
      </form>
    </AuthLayout>
  );
}
