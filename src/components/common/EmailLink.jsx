import { useState } from 'react';
import { siteConfig, emailLink } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

// Office email. Opens Gmail (computers) or the mail app (phones), and also copies
// the address, so visitors still have it if their mail page does not open.
export default function EmailLink({ className, children }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const onClick = () => {
    try {
      navigator.clipboard?.writeText(siteConfig.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }, () => {});
    } catch { /* clipboard not available */ }
  };
  return (
    <>
      <a {...emailLink()} className={className} onClick={onClick}>{children ?? siteConfig.email}</a>
      {copied && <span className="copied" role="status"> {t('common.emailCopied')}</span>}
    </>
  );
}
