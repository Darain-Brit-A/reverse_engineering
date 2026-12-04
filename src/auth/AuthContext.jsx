import { createContext, useCallback, useContext, useMemo, useState } from 'react';

/*
 * Demo login that lives entirely in this browser (there is no backend).
 *  - `nexora-user`: the signed-in user ({ name, email }), kept so a page reload stays signed in.
 *  - `nexora-accounts`: names saved by "Create account", by email, so signing in later shows the same name.
 * Passwords are never stored or checked: any email and password sign you in.
 */
const SESSION_KEY = 'nexora-user';
const ACCOUNTS_KEY = 'nexora-accounts';

// localStorage can be missing or blocked (private windows), so every access is wrapped.
function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore: the user simply stays signed in until the page is closed.
  }
}

function remove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore.
  }
}

// "arjun.sharma@nexora.com" -> "Arjun Sharma"
function nameFromEmail(email) {
  const local = email.split('@')[0] || 'Customer';
  return local
    .split(/[._\-+\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION_KEY, null));

  const startSession = useCallback((name, email) => {
    const next = { name, email };
    write(SESSION_KEY, next);
    setUser(next);
    return next;
  }, []);

  // Signs in with any email. Shows the name saved by "Create account", or one made from the email.
  const signIn = useCallback(
    (email) => {
      const cleanEmail = email.trim();
      const accounts = read(ACCOUNTS_KEY, {});
      const name = accounts[cleanEmail.toLowerCase()] ?? nameFromEmail(cleanEmail);
      return startSession(name, cleanEmail);
    },
    [startSession],
  );

  // Remembers the name for this email, then signs in.
  const createAccount = useCallback(
    (name, email) => {
      const cleanName = name.trim();
      const cleanEmail = email.trim();
      const accounts = read(ACCOUNTS_KEY, {});
      write(ACCOUNTS_KEY, { ...accounts, [cleanEmail.toLowerCase()]: cleanName });
      return startSession(cleanName, cleanEmail);
    },
    [startSession],
  );

  const signOut = useCallback(() => {
    remove(SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, signIn, createAccount, signOut }), [user, signIn, createAccount, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
