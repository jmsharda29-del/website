import Disclaimer from '../common/Disclaimer';
import { useLang } from '../../lib/i18n';
import { inr } from '../../lib/format';

// Deposit-only collection table (without interest), built from scheme.collection
export default function CollectionTable({ scheme }) {
  const { t } = useLang();
  const { amounts, days } = scheme.collection;
  return (
    <>
      <div className="table-wrap">
        <table className="rates collection">
          <thead>
            <tr>
              <th>{t('daily.perDay')}</th>
              {days.map((d) => <th key={d}>{t('daily.days', { n: d })}</th>)}
            </tr>
          </thead>
          <tbody>
            {amounts.map((a) => (
              <tr key={a}>
                <td><b>{inr(a)}</b></td>
                {days.map((d) => <td key={d}>{inr(a * d)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="fine">{t('daily.tableNote')}</p>
      <Disclaimer />
    </>
  );
}
