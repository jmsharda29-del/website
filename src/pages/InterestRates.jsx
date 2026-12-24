import PageBanner from '../components/common/PageBanner';
import Tbc from '../components/common/Tbc';
import Disclaimer from '../components/common/Disclaimer';
import { RateText } from '../components/common/Card';
import { deposits } from '../data/deposits';
import { loans, loanCategories } from '../data/loans';
import { periodRange } from '../lib/scheme';
import { useLang } from '../lib/i18n';

// One table for loans, one for deposits — all values from the data files
function RatesTable({ rows, kind, showCategory }) {
  const { t, tx, lang } = useLang();
  return (
    <div className="table-wrap">
      <table className="rates">
        <thead>
          <tr>
            <th>{t('common.scheme')}</th>
            {showCategory && <th>{t('common.category')}</th>}
            <th>{t('common.ratePa')}</th>
            <th>{t('common.period')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => {
            const period = periodRange(s, lang);
            const cat = showCategory && loanCategories.find((c) => c.id === s.category);
            return (
              <tr key={s.slug} className={s.featured ? 'row-featured' : ''}>
                <td className="r-name"><a href={`#${kind}-${s.slug}`}>{tx(s.name)}</a></td>
                {showCategory && <td data-label={t('common.category')}>{cat && tx(cat.name)}</td>}
                <td className="hl" data-label={t('common.ratePa')}><RateText scheme={s} /></td>
                <td data-label={t('common.period')}>{period ?? <Tbc />}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function InterestRates() {
  const { t } = useLang();
  return (
    <>
      <PageBanner title={t('nav.rates')} intro={t('rates.intro')} />
      <section className="section">
        <div className="wrap">
          <h2 className="h-sm">{t('common.loanRates')}</h2>
          <RatesTable rows={loans} kind="loan" showCategory />
          <h2 className="h-sm mt-lg">{t('common.depositRates')}</h2>
          <RatesTable rows={deposits} kind="deposit" />
          <p className="fine">{t('common.ratesNote')}</p>
          <Disclaimer />
        </div>
      </section>
    </>
  );
}
