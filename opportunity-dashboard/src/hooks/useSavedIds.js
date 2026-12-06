import { useEffect, useState } from 'react';
const KEY = 'opportunity-board:saved';
// Reads storage once on first render; null / bad JSON / blocked storage all fall back to [].
function read() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}
export function useSavedIds() {
  const [savedIds, setSavedIds] = useState(read);
  useEffect(() => {
    try { window.localStorage.setItem(KEY, JSON.stringify(savedIds)); } catch { /* storage unavailable: keep in memory */ }
  }, [savedIds]);
  const toggle = (id) => setSavedIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  return [savedIds, toggle];
}
