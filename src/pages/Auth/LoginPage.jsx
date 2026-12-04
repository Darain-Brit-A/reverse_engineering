import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import AuthField from './AuthField';
import AuthLayout from './AuthLayout';
import styles from './Auth.module.css';

/** /login: sign in with an email and a password (demo login, see AuthContext). */
export default function LoginPage() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Go back to the page the person came from, unless that was an account page.
  const from = location.state?.from;
  const destination = from && !['/login', '/create-account'].includes(from) ? from : '/';

  // Already signed in: nothing to do here.
  if (user) return <Navigate to={destination} replace />;

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    signIn(String(data.get('email')));
    navigate(destination, { replace: true });
  }

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Welcome back. Sign in to see your orders and wishlist."
      footer={
        <>
          New to nexora?{' '}
          <Link to="/create-account" state={location.state} className={styles.link}>
            Create an account
          </Link>
        </>
      }
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <AuthField label="Email" type="email" name="email" autoComplete="email" placeholder="you@domain.com" required />
        <AuthField
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Your password"
          required
        />
        <button type="submit" className={styles.submit}>
          Sign in
        </button>
      </form>
    </AuthLayout>
  );
}
