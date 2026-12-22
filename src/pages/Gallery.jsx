import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import PhotoTile from '../components/common/PhotoTile';
import { gallery } from '../data/gallery';
import { useLang } from '../lib/i18n';

export default function Gallery() {
  const { t, tx } = useLang();
  const [open, setOpen] = useState(null); // index of photo in the lightbox
  const n = gallery.length;

  useEffect(() => {
    if (open == null) return;
    const key = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % n);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + n) % n);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open, n]);

  const cur = open != null ? gallery[open] : null;

  return (
    <>
      <PageBanner title={t('nav.gallery')} intro={t('gallery.intro')} />
      <section className="section">
        <div className="wrap gallery-grid">
          {gallery.map((g, i) => (
            <PhotoTile key={i} image={g.image} caption={tx(g.caption) ?? t('gallery.soon')} tone={g.tone} onClick={() => setOpen(i)} />
          ))}
        </div>
      </section>
      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={(tx(cur.caption) ?? t('gallery.soon'))} onClick={() => setOpen(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <PhotoTile image={cur.image} caption={(tx(cur.caption) ?? t('gallery.soon'))} tone={cur.tone} />
            <button className="lb-btn lb-close" onClick={() => setOpen(null)} aria-label={t('nav.close')} autoFocus><X size={24} /></button>
            <button className="lb-btn lb-prev" onClick={() => setOpen((open - 1 + n) % n)} aria-label={t('btn.prev')}><ChevronLeft size={26} /></button>
            <button className="lb-btn lb-next" onClick={() => setOpen((open + 1) % n)} aria-label={t('btn.next')}><ChevronRight size={26} /></button>
          </div>
        </div>
      )}
    </>
  );
}
