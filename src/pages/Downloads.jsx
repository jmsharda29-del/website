import { FileText, Download, Phone } from 'lucide-react';
import { mainPhone } from '../data/siteConfig';
import PageBanner from '../components/common/PageBanner';
import { downloads } from '../data/downloads';
import { useLang } from '../lib/i18n';

export default function Downloads() {
  const { t, tx } = useLang();
  return (
    <>
      <PageBanner title={t('nav.downloads')} intro={t('downloads.intro')} />
      <section className="section">
        {!downloads.some((g) => g.items.some((it) => it.file)) ? (
          <div className="wrap">
            <div className="tbc-box">
              <p>{t('downloads.none')}</p>
              <a className="btn btn-secondary" href={`tel:${mainPhone.href}`}><Phone size={18} aria-hidden="true" /> {mainPhone.number}</a>
            </div>
          </div>
        ) : (
        <div className="wrap downloads">
          {downloads.map((g) => (
            <div key={g.group.en} className="dl-group">
              <h2 className="h-xs">{tx(g.group)}</h2>
              <ul>
                {g.items.map((it) => (
                  <li key={it.title}>
                    <FileText size={22} aria-hidden="true" />
                    <span>{it.title}</span>
                    {it.file ? (
                      <a className="btn btn-outline btn-sm" href={it.file} target="_blank" rel="noopener">
                        <Download size={16} aria-hidden="true" /> {t('btn.download')}
                      </a>
                    ) : (
                      <span className="soon">{t('btn.comingSoon')}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        )}
      </section>
    </>
  );
}
