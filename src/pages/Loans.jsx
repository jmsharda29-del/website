import PageBanner from '../components/common/PageBanner';
import Icon from '../components/common/Icon';
import { SchemeCard } from '../components/common/Card';
import { loansByCategory } from '../data/loans';
import { useLang } from '../lib/i18n';

// Loans grouped by category (from data/loans.js)
export default function Loans() {
  const { t, tx } = useLang();
  return (
    <>
      <PageBanner title={t('nav.loans')} intro={t('loans.intro')}>
        <div className="tabs-links">
          {loansByCategory.map((c) => (
            <button key={c.id} type="button" onClick={() => document.getElementById('cat-' + c.id)?.scrollIntoView({ behavior: 'smooth' })}>
              {tx(c.name)}
            </button>
          ))}
        </div>
      </PageBanner>
      {loansByCategory.map((c, i) => (
        <section key={c.id} id={'cat-' + c.id} className={`section${i % 2 ? ' tint' : ''}`}>
          <div className="wrap">
            <h2 className="h-sm with-icon"><Icon name={c.icon} /> {tx(c.name)}</h2>
            <div className="card-grid">
              {c.loans.map((s) => <SchemeCard key={s.slug} scheme={s} kind="loan" />)}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
