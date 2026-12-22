import { useEffect } from 'react';
import Field from './Field';
import { Phone } from 'lucide-react';
import { WhatsApp } from '../common/Icon';
import { siteConfig, mainPhone } from '../../data/siteConfig';
import Disclaimer from '../common/Disclaimer';
import { usePersist } from '../../lib/persist';
import { useLang } from '../../lib/i18n';
import { inr } from '../../lib/format';
import { emi, rateRange, periodMonths } from '../../lib/scheme';
import { loans } from '../../data/loans';

// Loans whose rate is a plain % p.a. can pre-fill the calculator
const emiLoans = loans.filter((l) => l.rateMin != null && l.rateType !== 'aboveFd');

// Loan EMI calculator. preset = loan slug (from #emi-<slug>) → pre-fills rate and tenure.
export default function EmiCalc({ preset }) {
  const { t, tx } = useLang();
  const [loan, setLoan] = usePersist('emi.loan', '');
  const [amount, setAmount] = usePersist('emi.amount', 100000);
  const [rate, setRate] = usePersist('emi.rate', 12);
  const [months, setMonths] = usePersist('emi.months', 12);

  const applyLoan = (slug) => {
    setLoan(slug);
    const l = emiLoans.find((x) => x.slug === slug);
    if (!l) return;
    setRate(l.rateMin);
    const m = periodMonths(l);
    if (m) setMonths(m);
  };

  // Opened from a loan page → pre-fill once for that loan
  useEffect(() => {
    if (preset && emiLoans.some((l) => l.slug === preset)) applyLoan(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  const selected = emiLoans.find((l) => l.slug === loan);
  const P = Number(amount) || 0, R = Number(rate) || 0, N = Number(months) || 0;
  const m = emi(P, R, N);
  const total = m * N;
  const interest = Math.max(0, total - P);
  const share = total ? (P / total) * 100 : 100;

  return (
    <div className="calc">
      <div className="calc-inputs">
        <label className="select-field">
          <span>{t('calc.scheme')}</span>
          <select id="emi-loan" value={loan} onChange={(e) => applyLoan(e.target.value)}>
            <option value="">{t('calc.anyLoan')}</option>
            {emiLoans.map((l) => <option key={l.slug} value={l.slug}>{tx(l.name)} ({rateRange(l)})</option>)}
          </select>
        </label>
        {selected && rateRange(selected) !== `${selected.rateMin}%` && (
          <p className="calc-rate-note">{t('calc.rangeNote', { r: rateRange(selected) })}</p>
        )}
        <Field id="emi-amount" label={t('calc.loanAmount')} value={amount} onChange={setAmount} min={5000} max={5000000} step={5000} prefix="₹" />
        <Field id="emi-rate" label={t('calc.rate')} value={rate} onChange={setRate} min={1} max={30} step={0.25} suffix="%" />
        <Field id="emi-months" label={t('calc.months')} value={months} onChange={setMonths} min={1} max={120} step={1} />
      </div>
      <div className="calc-result">
        <span className="calc-label">{t('calc.emi')}</span>
        <strong className="calc-big">{inr(m)}</strong>
        <div className="split" role="img" aria-label={`${t('calc.principal')} ${share.toFixed(0)}%`}>
          <span style={{ width: share + '%' }} />
        </div>
        <dl>
          <div><dt><i className="dot p" />{t('calc.principal')}</dt><dd>{inr(P)}</dd></div>
          <div><dt><i className="dot i" />{t('calc.totalInterest')}</dt><dd>{inr(interest)}</dd></div>
          <div className="sum"><dt>{t('calc.totalPayment')}</dt><dd>{inr(total)}</dd></div>
        </dl>
        <Disclaimer light textKey="calc.emiDisclaimer" />
        <div className="calc-cta">
          <a className="btn btn-secondary" href={`tel:${mainPhone.href}`}><Phone size={18} aria-hidden="true" /> {t('btn.callToApply')}</a>
          <a className="btn btn-light" href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(t('wa.emi', { a: inr(P), e: inr(m), m: N, r: R }))}`} target="_blank" rel="noopener"><WhatsApp /> {t('btn.whatsappApply')}</a>
        </div>
      </div>
    </div>
  );
}
