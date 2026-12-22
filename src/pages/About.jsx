import { useEffect } from 'react';
import { Eye, Target, Quote, Handshake } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Tbc from '../components/common/Tbc';
import { directors, directorsStatus, chairman, vision, mission } from '../data/directors';
import { siteConfig } from '../data/siteConfig';
import { useLang } from '../lib/i18n';

function Avatar({ photo, size }) {
  return photo
    ? <img className="avatar" src={photo} alt="" width={size} height={size} />
    : <span className="avatar" style={{ width: size, height: size }} aria-hidden="true"><Handshake size={size * 0.4} /></span>;
}

// One page with three sections; #about-vision, #about-board, #about-chairman scroll to them.
// Text comes from data/directors.js; anything null shows "Details coming soon".
export default function About({ section }) {
  const { t, tx } = useLang();

  useEffect(() => {
    const el = section && document.getElementById('sec-' + section);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [section]);

  const sub = { vision: 'nav.vision', board: 'nav.board', chairman: 'nav.chairman' }[section];
  const crumbs = sub ? [{ label: t('nav.about'), href: '#about' }, { label: t(sub) }] : [{ label: t('nav.about') }];
  const tg = siteConfig.taglines;
  // Board / chairman sections appear only once real details are filled in data/directors.js
  const boardReady = directors.some((d) => d.photo);
  const chairmanReady = !!(chairman.name || chairman.message);

  return (
    <>
      <PageBanner title={tx(siteConfig.name)} intro={t('about.intro', { y: tx(siteConfig.established) })} crumbs={crumbs}>
        <p className="banner-tag2">{tx(siteConfig.tagline)}</p>
        {(boardReady || chairmanReady) && (
          <div className="tabs-links">
            {boardReady && <a href="#about-board">{t('nav.board')}</a>}
            {chairmanReady && <a href="#about-chairman">{t('nav.chairman')}</a>}
          </div>
        )}
      </PageBanner>

      <section className="section" id="sec-vision">
        <div className="wrap">
          <ul className="tagline-row">
            {[siteConfig.tagline, tg.savings, tg.dreams, tg.trust, tg.drops].map((x) => <li key={x.en}>{tx(x)}</li>)}
          </ul>
          {/* Vision & mission hidden until the text is provided */}
          {false && <div className="vm-grid">
            <div className="vm-card">
              <span className="vm-icon"><Eye size={26} aria-hidden="true" /></span>
              <h2>{t('about.vision')}</h2>
              {vision ? <p className="lead">{tx(vision)}</p> : <Tbc />}
            </div>
            <div className="vm-card">
              <span className="vm-icon"><Target size={26} aria-hidden="true" /></span>
              <h2>{t('about.mission')}</h2>
              {mission ? <ul className="ticks">{tx(mission).map((m) => <li key={m}>{m}</li>)}</ul> : <Tbc />}
            </div>
          </div>}
          <p className="fine">{t('about.regLine', { no: siteConfig.registrationNo })}</p>
        </div>
      </section>

      {boardReady && <section className="section tint" id="sec-board">
        <div className="wrap">
          <h2 className="h-sm">{t('nav.board')} {directorsStatus === 'tbc' && <Tbc />}</h2>
          <div className="board-grid">
            {directors.map((d, i) => (
              <div className={`person${i === 0 ? ' lead-person' : ''}`} key={i}>
                <Avatar photo={d.photo} size={i === 0 ? 96 : 80} />
                <strong>{t('about.nameSoon')}</strong>
                <span>{tx(d.role)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>}

      {chairmanReady && <section className="section" id="sec-chairman">
        <div className="wrap chairman">
          <div className="chairman-side">
            <Avatar photo={chairman.photo} size={160} />
            <strong>{chairman.name ?? t('about.nameSoon')}</strong>
            <span>{tx(directors[0].role)}</span>
          </div>
          <div>
            <h2>{t('nav.chairman')}</h2>
            <blockquote>
              <Quote size={28} aria-hidden="true" />
              {tx(chairman.quote)}
            </blockquote>
            {chairman.message ? tx(chairman.message).map((p, i) => <p key={i}>{p}</p>) : <Tbc />}
          </div>
        </div>
      </section>}
    </>
  );
}
