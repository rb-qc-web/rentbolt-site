// The move-in date picked in the home search. No listing carries an
// availability date, so it filters nothing; it is remembered in this browser
// and pre-fills the visit and find-a-place forms, where the team uses it.
export const MOVE_IN_KEY = "rb_movein";

/** The remembered date (YYYY-MM-DD), if it is still in the future. */
export function readMoveIn() {
  try {
    const v = localStorage.getItem(MOVE_IN_KEY) || "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return "";
    return v >= new Date().toISOString().slice(0, 10) ? v : "";
  } catch {
    return "";
  }
}
