import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import Logo from './Logo';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';
import Button from '../common/Button';
import { navItems } from './navItems';
import { useLang } from '../../lib/i18n';

// Which top-level item a route belongs to (for the active underline)
const section = (route) => {
  if (route.startsWith('about')) return '#about';
  if (route.startsWith('deposit-') || route === 'deposits') return '#deposits';
  if (route.startsWith('loan')) return '#loans';
  if (route.startsWith('calc') || route.startsWith('emi-')) return '#calculators';
  return '#' + route;
};

export default function Header({ route }) {
  const { t } = useLang();
  const [open, setOpen] = useState(null);      // open dropdown href
  const [mobile, setMobile] = useState(false); // mobile drawer
  const navRef = useRef(null);
  const active = section(route);

  // Close menus on page change, Escape, or click outside
  useEffect(() => { setOpen(null); setMobile(false); }, [route]);
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && setOpen(null);
    const click = (e) => navRef.current && !navRef.current.contains(e.target) && setOpen(null);
    addEventListener('keydown', key);
    addEventListener('click', click);
    return () => { removeEventListener('keydown', key); removeEventListener('click', click); };
  }, []);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Logo />
        <nav className="main-nav" ref={navRef} aria-label="Main">
          <ul>
            {navItems.map((item) => {
              const has = !!item.type;
              const isOpen = open === item.href;
              const panelId = 'menu-' + item.href.slice(1);
              return (
                <li
                  key={item.href}
                  className={`${has ? 'has-menu' : ''}${isOpen ? ' open' : ''}${item.type === 'mega' ? ' is-mega' : ''}`}
                  onMouseEnter={() => has && setOpen(item.href)}
                  onMouseLeave={() => has && setOpen(null)}
                >
                  {has ? (
                    <>
                      <a href={item.href} className={active === item.href ? 'active' : ''}>{t(item.key)}</a>
                      <button
                        className="menu-toggle"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        aria-label={t(item.key)}
                        onClick={(e) => { e.stopPropagation(); setOpen(isOpen ? null : item.href); }}
                      >
                        <ChevronDown size={16} />
                      </button>
                      <MegaMenu item={item} id={panelId} />
                    </>
                  ) : (
                    <a href={item.href} className={active === item.href ? 'active' : ''}>{t(item.key)}</a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="header-cta">
          <Button href="#contact" variant="secondary">{t('btn.contactUs')}</Button>
        </div>
        <button className="burger" onClick={() => setMobile(true)} aria-label={t('nav.menu')} aria-expanded={mobile}>
          <Menu size={26} />
        </button>
      </div>
      <MobileMenu open={mobile} onClose={() => setMobile(false)} />
    </header>
  );
}
