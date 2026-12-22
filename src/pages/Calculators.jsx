import { useEffect } from 'react';
import { Calculator, PiggyBank } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import EmiCalc from '../components/calculators/EmiCalc';
import DailyCalc from '../components/calculators/DailyCalc';
import { useLang } from '../lib/i18n';

// #calculators shows both; #calc-emi / #calc-daily scroll to one;
// #emi-<loan-slug> opens the EMI calculator pre-filled for that loan.
export default function Calculators({ which, loan }) {
  const { t } = useLang();

  useEffect(() => {
    const el = which && document.getElementById('sec-' + which);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [which, loan]);

  const sub = { emi: 'nav.emi', daily: 'nav.daily' }[which];
  const crumbs = sub ? [{ label: t('nav.calculators'), href: '#calculators' }, { label: t(sub) }] : [{ label: t('nav.calculators') }];

  return (
    <>
      <PageBanner title={t('nav.calculators')} crumbs={crumbs}>
        <div className="tabs-links">
          <a href="#calc-emi">{t('nav.emi')}</a>
          <a href="#calc-daily">{t('nav.daily')}</a>
        </div>
      </PageBanner>
      <section className="section" id="sec-emi">
        <div className="wrap">
          <h2 className="h-sm with-icon"><Calculator aria-hidden="true" /> {t('nav.emi')}</h2>
          <p className="lead">{t('calc.emiIntro')}</p>
          <EmiCalc preset={loan} />
        </div>
      </section>
      <section className="section tint" id="sec-daily">
        <div className="wrap">
          <h2 className="h-sm with-icon"><PiggyBank aria-hidden="true" /> {t('nav.daily')}</h2>
          <p className="lead">{t('daily.calcIntro')}</p>
          <DailyCalc />
        </div>
      </section>
    </>
  );
}
