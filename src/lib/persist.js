import { useState } from 'react';

// Keeps form and calculator values when the page is reloaded by a new version
// in the Claude artifact viewer (window.claude.hot). On a normal website it does nothing.

const store = {};
let initial = {};

export function initPersist(data) {
  initial = data || {};
  window.claude?.hot?.snapshot?.(() => store);
}

export function usePersist(key, init) {
  const [value, setValue] = useState(() => (key in initial ? initial[key] : init));
  store[key] = value;
  return [value, setValue];
}
