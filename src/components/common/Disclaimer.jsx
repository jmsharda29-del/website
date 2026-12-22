import { Info } from 'lucide-react';
import { useLang } from '../../lib/i18n';

// Required note under every estimated figure or calculator.
export default function Disclaimer({ light, textKey = 'common.disclaimer' }) {
  const { t } = useLang();
  return (
    <p className={`disclaimer${light ? ' light' : ''}`}>
      <Info size={15} aria-hidden="true" /> {t(textKey)}
    </p>
  );
}
