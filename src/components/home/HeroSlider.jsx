import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight} from 'lucide-react';
import HeroArt from './HeroArt';
import Button from '../common/Button';
import { heroSlides } from '../../data/hero';
import { useLang } from '../../lib/i18n';

// Native horizontal scroller with snap; arrows, dots, keyboard and auto-play.
export default function HeroSlider() {
  const { t, tx } = useLang();
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const n = heroSlides.length;

  const go = (i) => {
    const el = track.current;
    if (!el) return;
    const next = (i + n) % n;
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  };

  // Track which slide is visible
  useEffect(() => {
    const el = track.current;
    const on = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, []);

  // Auto-play every 5s, always on
  useEffect(() => {
    const id = setInterval(() => go(index + 1), 5000);
    return () => clearInterval(id);
  });

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  };

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      onKeyDown={onKey}
    >
      <div className="hero-track" ref={track} tabIndex={0}>
        {heroSlides.map((s, i) => {
          const H = i === 0 ? 'h1' : 'h2'; // one h1 per page
          return (
          <div className="hero-slide" key={i} aria-roledescription="slide" aria-label={`${i + 1} / ${n}`} aria-hidden={i !== index}>
            <div className="wrap hero-inner">
              <div className="hero-copy">
                <H className="hero-title">{tx(s.title)}</H>
                <p>{tx(s.text)}</p>
                <div className="hero-btns">
                  <Button href={s.cta.href} variant="secondary" tabIndex={i === index ? 0 : -1}>{tx(s.cta.label)}</Button>
                  {s.cta2 && <Button href={s.cta2.href} variant="light" tabIndex={i === index ? 0 : -1}>{tx(s.cta2.label)}</Button>}
                </div>
              </div>
              <div className="hero-pic">
                {s.image ? <img src={s.image} alt="" /> : <HeroArt art={s.art} />}
              </div>
            </div>
          </div>
          );
        })}
      </div>
      <div className="hero-controls wrap">
        <button className="hero-arrow" onClick={() => go(index - 1)} aria-label={t('btn.prev')}><ChevronLeft size={22} /></button>
        <div className="hero-dots">
          {heroSlides.map((_, i) => (
            <button key={i} className={i === index ? 'on' : ''} onClick={() => go(i)} aria-label={`${i + 1}`} aria-current={i === index} />
          ))}
        </div>
        <button className="hero-arrow" onClick={() => go(index + 1)} aria-label={t('btn.next')}><ChevronRight size={22} /></button>
      </div>
    </section>
  );
}
