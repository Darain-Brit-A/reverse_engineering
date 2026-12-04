// Small wrappers around localStorage. It can be missing or blocked (private windows, blocked site
// data), so every access is wrapped and the site keeps working without it.

export function readStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStored(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore: the value just lasts until the page is closed.
  }
}

export function removeStored(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore.
  }
}
