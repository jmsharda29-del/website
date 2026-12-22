import { useEffect, useState } from 'react';

// Tiny hash router: pages are #home, #deposits, #deposit-saving, #loan-gold, etc.
// Plain #names work on any static host (and inside the Claude artifact viewer).
// To move to clean URLs later, swap this for react-router; the page names stay the same.

const current = () => decodeURIComponent(location.hash.replace(/^#/, '')) || 'home';

export function useRoute() {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    const on = () => setRoute(current());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}
