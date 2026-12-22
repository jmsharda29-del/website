import { ArrowRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import Icon from '../common/Icon';
import { RateText } from '../common/Card';
import { loansByCategory } from '../../data/loans';
import { useLang } from '../../lib/i18n';

// One card per loan category, listing its loans with their rates
export default function LoanCategories() {
  const { t, tx } = useLang();
  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle
          title={t('home.loanTitle')}
          sub={t('home.loanSub')}
          action={<a className="link-more" href="#loans">{t('btn.viewAll')} <ArrowRight size={16} aria-hidden="true" /></a>}
        />
        <p className="swipe-hint" aria-hidden="true">{t('common.swipe')} <ArrowRight size={15} /></p>
        <div className="cat-grid swipe-row">
          {loansByCategory.map((c) => (
            <article key={c.id} className="cat-card">
              <span className="scheme-icon"><Icon name={c.icon} /></span>
              <h3>{tx(c.name)}</h3>
              <ul>
                {c.loans.map((l) => (
                  <li key={l.slug}>
                    <a href={`#loan-${l.slug}`}>{tx(l.name)}</a>
                    <span className="cat-rate"><RateText scheme={l} /></span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
