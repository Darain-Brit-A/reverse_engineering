import styles from './Auth.module.css';

/** The white card both account pages sit in: a title, a short line, the form, and a link to the other page. */
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <section className={styles.page} aria-labelledby="auth-title">
      <div className={styles.card}>
        <h1 id="auth-title" className={styles.title}>
          {title}
        </h1>
        <p className={styles.subtitle}>{subtitle}</p>
        {children}
        <p className={styles.switch}>{footer}</p>
      </div>
    </section>
  );
}
