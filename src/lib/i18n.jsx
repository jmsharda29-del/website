import { createContext, useContext, useEffect, useState } from 'react';
import en from '../i18n/en.json';
import mr from '../i18n/mr.json';

const dict = { en, mr };
const LangContext = createContext(null);

// Opens in Marathi. A switch to English is kept for this visit only (until the tab
// or browser is closed), so a refresh doesn't jump back to Marathi.
function readLang() {
  try { return sessionStorage.getItem('lang') === 'en' ? 'en' : 'mr'; } catch { return 'mr'; }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { sessionStorage.setItem('lang', lang); } catch { /* storage unavailable */ }
  }, [lang]);

  // t('key', {x: 1}) → UI string with {x} replaced
  const t = (key, vars) => {
    let s = dict[lang][key] ?? dict.en[key] ?? key;
    if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
    return s;
  };
  // tx(value) → value can be a string, an array, or { en, mr }
  const tx = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang] ?? v.en : v);

  return (
    <LangContext.Provider value={{ lang, setLang, t, tx }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
