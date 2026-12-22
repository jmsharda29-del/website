import { ChevronRight } from 'lucide-react';
import { useLang } from '../../lib/i18n';

// items: [{ label, href? }] — the last item is the current page
export default function Breadcrumb({ items }) {
  const { t } = useLang();
  const all = [{ label: t('nav.home'), href: '#home' }, ...items];
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {all.map((it, i) => (
        <span key={i}>
          {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
          {it.href && i < all.length - 1 ? <a href={it.href}>{it.label}</a> : <span aria-current="page">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}
