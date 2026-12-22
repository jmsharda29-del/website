import { Hourglass } from 'lucide-react';
import { useLang } from '../../lib/i18n';

// Small "Details coming soon" badge for anything not confirmed yet.
export default function Tbc({ className = '' }) {
  const { t } = useLang();
  return (
    <span className={`tbc ${className}`}>
      <Hourglass size={12} aria-hidden="true" /> {t('common.tbc')}
    </span>
  );
}

// Shows the value, or the badge when the value is missing.
export function OrTbc({ value }) {
  return value == null || value === '' ? <Tbc /> : <>{value}</>;
}
