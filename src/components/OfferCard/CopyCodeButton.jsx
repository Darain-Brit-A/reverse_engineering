import { useEffect, useState } from 'react';
import { CheckIcon, CopyIcon } from '../Icons/Icons';
import styles from './OfferCard.module.css';

const RESET_AFTER_MS = 2000;

export default function CopyCodeButton({ code }) {
  const [copied, setCopied] = useState(false);

  // Go back to "Copy Code" a couple of seconds after copying.
  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), RESET_AFTER_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (e.g. non-secure origin); leave the button unchanged.
    }
  }

  return (
    <button type="button" className={styles.copyButton} onClick={handleCopy}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{copied ? 'Copied!' : 'Copy Code'}</span>
    </button>
  );
}
