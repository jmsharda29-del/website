import { ArrowRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import { SchemeCard } from '../common/Card';
import { deposits } from '../../data/deposits';
import { loans } from '../../data/loans';
import { useLang } from '../../lib/i18n';

// Home page section for deposits or loans. limit = how many cards to show.
export default function SchemeCards({ kind, limit = 6 }) {
  const { t } = useLang();
  const isDep = kind === 'deposit';
  const list = (isDep ? deposits : loans).slice(0, limit);
  const href = isDep ? '#deposits' : '#loans';
  return (
    <section className={`section ${isDep ? '' : 'tint'}`}>
      <div className="wrap">
        <SectionTitle
          title={t(isDep ? 'home.depositTitle' : 'home.loanTitle')}
          sub={t(isDep ? 'home.depositSub' : 'home.loanSub')}
          action={<a className="link-more" href={href}>{t('btn.viewAll')} <ArrowRight size={16} aria-hidden="true" /></a>}
        />
        <p className="swipe-hint" aria-hidden="true">{t('common.swipe')} <ArrowRight size={15} /></p>
        <div className={`card-grid swipe-row${list.length === 4 ? ' four' : ''}`}>
          {list.map((s) => <SchemeCard key={s.slug} scheme={s} kind={kind} />)}
        </div>
      </div>
    </section>
  );
}
