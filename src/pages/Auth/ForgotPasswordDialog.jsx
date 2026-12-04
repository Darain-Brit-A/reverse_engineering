import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CloseIcon } from '../../components/Icons/Icons';
import AuthField from './AuthField';
import styles from './Auth.module.css';

// How long "Code sent" stays on the button before the popup goes down.
const SENT_PAUSE_MS = 1600;
// Must match the slide-down animation in Auth.module.css.
const SLIDE_MS = 350;

/**
 * The "Forgot password?" popup: it asks for an email id and has a "Send code" button. After the
 * button is clicked it reads "Code sent", and then the popup slides down and closes.
 * Demo only: there is no server, so no email is really sent.
 *
 * It is a normal fixed overlay (not the browser's built-in <dialog>), because a built-in dialog sits
 * above everything, including the custom bubble cursor, which would then disappear.
 */
export default function ForgotPasswordDialog({ open, initialEmail = '', onClose }) {
  // The content is only mounted while open, so every opening starts fresh (empty "sent" state).
  return open ? <DialogContent initialEmail={initialEmail} onClose={onClose} /> : null;
}

function DialogContent({ initialEmail, onClose }) {
  const [email, setEmail] = useState(initialEmail);
  const [sent, setSent] = useState(false);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef(null);
  const timers = useRef([]);
  const closingRef = useRef(false);
  // Always call the latest onClose without restarting the effect below.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Plays the slide-down, then tells the parent to close.
  const requestClose = useRef(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timers.current.push(setTimeout(() => onCloseRef.current(), reduceMotion ? 0 : SLIDE_MS));
  }).current;

  // Focus the email field, close on Escape, keep Tab inside the popup, and hand focus back after.
  useEffect(() => {
    const opener = document.activeElement;
    const dialog = dialogRef.current;
    dialog.querySelector('input')?.focus();

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        requestClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusable = [...dialog.querySelectorAll('button:not([disabled]), input:not([readonly])')];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    const pendingTimers = timers.current;
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      pendingTimers.forEach(clearTimeout);
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [requestClose]);

  function handleSubmit(e) {
    e.preventDefault();
    if (sent) return;
    setSent(true);
    timers.current.push(setTimeout(requestClose, SENT_PAUSE_MS));
  }

  return (
    <div
      className={`${styles.overlay} ${closing ? styles.overlayClosing : ''}`}
      onClick={(e) => {
        // A click on the dark area around the popup closes it.
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="forgot-title"
        className={`${styles.dialog} ${closing ? styles.dialogClosing : ''}`}
      >
        <button type="button" className={styles.dialogClose} aria-label="Close" onClick={requestClose}>
          <CloseIcon size={20} />
        </button>

        <h2 id="forgot-title" className={styles.dialogTitle}>
          Forgot password?
        </h2>
        <p className={styles.dialogText}>Enter your email id and we&apos;ll send you a code to reset it.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <AuthField
            label="Email id"
            type="email"
            name="reset-email"
            autoComplete="email"
            placeholder="you@domain.com"
            required
            readOnly={sent}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className={`${styles.submit} ${sent ? styles.submitSent : ''}`} disabled={sent}>
            {sent ? (
              <>
                <CheckIcon size={18} />
                Code sent
              </>
            ) : (
              'Send code'
            )}
          </button>
        </form>

        {/* Read out by screen readers when the code is sent; its height is kept so nothing jumps. */}
        <p className={styles.dialogNote} aria-live="polite">
          {sent ? `We sent a code to ${email}.` : ''}
        </p>
      </div>
    </div>
  );
}
