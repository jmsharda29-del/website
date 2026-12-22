import { ArrowRight, Star } from 'lucide-react';
import Icon from '../common/Icon';
import { RateText } from '../common/Card';
import { useLang } from '../../lib/i18n';

function MegaItem({ s, kind, featured }) {
  const { t, tx } = useLang();
  return (
    <a href={`#${kind}-${s.slug}`} className={`mega-item${featured ? ' mega-featured' : ''}`}>
      <span className="mega-icon"><Icon name={s.icon} size={20} /></span>
      <span>
        <strong>{tx(s.name)} {featured && <em className="mini-badge"><Star size={11} aria-hidden="true" /> {t('common.featured')}</em>}</strong>
        <small><RateText scheme={s} compact /></small>
      </span>
    </a>
  );
}

// Dropdown panel for one menu item: loans grouped by category, deposits with the
// featured scheme highlighted, or a short list ('drop').
export default function MegaMenu({ item, id }) {
  const { t, tx } = useLang();

  if (item.type === 'drop') {
    return (
      <div className="dropdown" id={id}>
        {item.children.map((c) => <a key={c.href} href={c.href}>{t(c.key)}</a>)}
      </div>
    );
  }

  return (
    <div className={`mega${item.groups ? ' mega-wide' : ''}`} id={id}>
      {item.groups ? (
        <div className="mega-groups">
          {item.groups.map((g) => (
            <div key={g.id} className="mega-group">
              <span className="mega-group-title"><Icon name={g.icon} size={16} /> {tx(g.name)}</span>
              {g.loans.map((s) => <MegaItem key={s.slug} s={s} kind={item.kind} />)}
            </div>
          ))}
        </div>
      ) : (
        <div className="mega-grid">
          {item.schemes.map((s) => <MegaItem key={s.slug} s={s} kind={item.kind} featured={s.featured} />)}
        </div>
      )}
      <a className="mega-all" href={item.href}>
        {t(item.allKey)} <ArrowRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
