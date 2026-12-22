import { siteConfig } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

// Uses siteConfig.logo if set; otherwise draws a simple emblem.
export default function Logo({ light }) {
  const { tx } = useLang();
  return (
    <a className={`logo${light ? ' light' : ''}`} href="#home" aria-label={tx(siteConfig.name)}>
      {siteConfig.logo ? (
        <img src={siteConfig.logo} alt="" />
      ) : (
        <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
          <circle cx="24" cy="24" r="23" fill="#0B3C7D" stroke="#C9A227" strokeWidth="2" />
          <path d="M24 9l12 7H12z" fill="#F28C28" />
          <rect x="14" y="18" width="3.5" height="13" fill="#fff" />
          <rect x="22.25" y="18" width="3.5" height="13" fill="#fff" />
          <rect x="30.5" y="18" width="3.5" height="13" fill="#fff" />
          <rect x="11" y="32" width="26" height="3.5" fill="#C9A227" />
          <rect x="9" y="36.5" width="30" height="2.5" fill="#fff" />
        </svg>
      )}
      <span className="logo-text">
        <strong>{tx(siteConfig.name)}</strong>
        <small>{tx(siteConfig.tagline)}</small>
      </span>
    </a>
  );
}
