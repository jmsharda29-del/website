import PageBanner from '../components/common/PageBanner';
import { navItems, megaLinks } from '../components/layout/navItems';
import { useLang } from '../lib/i18n';

export default function Sitemap() {
  const { t, tx } = useLang();
  const items = [...navItems, { key: 'nav.contactFull', href: '#contact' }];
  return (
    <>
      <PageBanner title={t('nav.sitemap')} intro={t('sitemap.intro')} />
      <section className="section">
        <div className="wrap sitemap">
          {items.map((item) => {
            const kids = item.type === 'mega'
              ? megaLinks(item, t, tx)
              : item.children?.map((c) => ({ label: t(c.key), href: c.href }));
            return (
              <div key={item.href}>
                <a className="sm-top" href={item.href}>{t(item.key)}</a>
                {kids && <ul>{kids.map((k) => <li key={k.href}><a href={k.href}>{k.label}</a></li>)}</ul>}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
