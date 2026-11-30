// Remembers the admin password in this browser for 12 hours, across tabs.
//
// It used to live in sessionStorage, which belongs to one tab: any link that
// opened a new tab, or a tool opened in another tab, asked for the password
// again. localStorage is shared by every tab of the site in this browser.
// "Sign out" clears it at once, and it expires on its own after 12 hours so
// a forgotten shared computer does not stay signed in for good.
//
// Same three-method shape as sessionStorage, so callers did not change.
// Wrapped in try/catch: storage can be blocked (private mode, strict
// settings), and the admin must then simply ask for the password.

const TTL_MS = 12 * 60 * 60 * 1000;

export const adminStore = {
  getItem(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const { v, exp } = JSON.parse(raw);
      if (!v || !exp || Date.now() > exp) { localStorage.removeItem(key); return null; }
      return v;
    } catch {
      return null;
    }
  },
  setItem(key, value) {
    try { localStorage.setItem(key, JSON.stringify({ v: value, exp: Date.now() + TTL_MS })); } catch { /* blocked */ }
    // Clear the old per-tab copy so the two can never disagree.
    try { sessionStorage.removeItem(key); } catch { /* blocked */ }
  },
  removeItem(key) {
    try { localStorage.removeItem(key); } catch { /* blocked */ }
    try { sessionStorage.removeItem(key); } catch { /* blocked */ }
  },
};
