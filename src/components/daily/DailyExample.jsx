import Disclaimer from '../common/Disclaimer';
import { useLang } from '../../lib/i18n';
import { inr } from '../../lib/format';
import { dailyCollection } from '../../lib/scheme';

// Worked example: ₹X per day for N days → deposited + approx. interest = approx. maturity
export default function DailyExample({ scheme, light }) {
  const { t } = useLang();
  const { daily, days } = scheme.example;
  const r = dailyCollection(daily, days, scheme.rateMin);
  return (
    <div className={`daily-example${light ? ' light' : ''}`}>
      <p className="de-title">{t('daily.exampleTitle', { a: inr(daily), n: days })}</p>
      <div className="de-sum">
        <div><span>{t('daily.deposited')}</span><strong>{inr(r.deposited)}</strong></div>
        <i aria-hidden="true">+</i>
        <div><span>{t('daily.approxInterest')}</span><strong>{inr(r.interest)}</strong></div>
        <i aria-hidden="true">=</i>
        <div className="de-total"><span>{t('daily.approxMaturity')}</span><strong>{inr(r.maturity)}</strong></div>
      </div>
      <Disclaimer light={light} />
    </div>
  );
}
