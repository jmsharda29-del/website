import { useEffect } from 'react';
import TopBar from './components/layout/TopBar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import FloatingActions from './components/common/FloatingActions';
import Home from './pages/Home';
import About from './pages/About';
import Deposits from './pages/Deposits';
import DepositDetail from './pages/DepositDetail';
import Loans from './pages/Loans';
import LoanDetail from './pages/LoanDetail';
import InterestRates from './pages/InterestRates';
import Calculators from './pages/Calculators';
import Branches from './pages/Branches';
import Gallery from './pages/Gallery';
import Downloads from './pages/Downloads';
import Contact from './pages/Contact';
import Sitemap from './pages/Sitemap';
import NotFound from './pages/NotFound';
import { useRoute } from './lib/router';
import { siteConfig } from './data/siteConfig';
import { useLang } from './lib/i18n';

// Routes (hash names). "downloads" is avoided as a name because some hosts reserve it.
function page(route) {
  if (route === 'home') return <Home />;
  if (route === 'about') return <About />;
  if (route.startsWith('about-')) return <About section={route.slice(6)} />;
  if (route === 'deposits') return <Deposits />;
  if (route.startsWith('deposit-')) return <DepositDetail slug={route.slice(8)} />;
  if (route === 'loans') return <Loans />;
  if (route.startsWith('loan-')) return <LoanDetail slug={route.slice(5)} />;
  if (route === 'rates') return <InterestRates />;
  if (route === 'calculators') return <Calculators />;
  if (route.startsWith('calc-')) return <Calculators which={route.slice(5)} />;
  if (route.startsWith('emi-')) return <Calculators which="emi" loan={route.slice(4)} />;
  if (route === 'branches') return <Branches />;
  if (route === 'gallery') return <Gallery />;
  if (route === 'download-forms') return <Downloads />;
  if (route === 'contact') return <Contact />;
  if (route === 'sitemap') return <Sitemap />;
  return <NotFound />;
}

export default function App() {
  const route = useRoute();
  const { tx } = useLang();

  // New page → back to top (sub-sections scroll themselves)
  useEffect(() => {
    if (!/^(about|calc|emi)-/.test(route)) scrollTo(0, 0);
  }, [route]);

  // Tab title: "<page heading> | <society name>"
  useEffect(() => {
    const base = tx(siteConfig.name);
    const id = setTimeout(() => {
      const h = document.querySelector('main h1')?.textContent.trim();
      document.title = route !== 'home' && h && h !== base ? `${h} | ${base}` : base;
    });
    return () => clearTimeout(id);
  }, [tx, route]);

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <TopBar />
      <Header route={route} />
      <main id="main" tabIndex={-1} key={route}>{page(route)}</main>
      <Footer />
      <FloatingActions />
    </>
  );
}
