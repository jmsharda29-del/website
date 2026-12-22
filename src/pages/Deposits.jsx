import PageBanner from '../components/common/PageBanner';
import { SchemeCard } from '../components/common/Card';
import DailyFeature from '../components/home/DailyFeature';
import { deposits } from '../data/deposits';
import { useLang } from '../lib/i18n';

// Featured scheme (Daily Collection) first as a banner, then all deposit cards
export default function Deposits() {
  const { t } = useLang();
  return (
    <>
      <PageBanner title={t('nav.deposits')} intro={t('deposits.intro')} />
      <DailyFeature />
      <section className="section">
        <div className="wrap card-grid">
          {deposits.map((s) => <SchemeCard key={s.slug} scheme={s} kind="deposit" />)}
        </div>
      </section>
    </>
  );
}
