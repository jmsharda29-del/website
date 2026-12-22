import SectionTitle from '../common/SectionTitle';
import PhotoTile from '../common/PhotoTile';
import Button from '../common/Button';
import { gallery } from '../../data/gallery';
import { useLang } from '../../lib/i18n';

export default function GalleryTeaser() {
  const { t, tx } = useLang();
  return (
    <section className="section tint">
      <div className="wrap">
        <SectionTitle title={t('home.galleryTitle')} sub={t('home.gallerySub')} action={<Button href="#gallery" variant="outline">{t('btn.viewGallery')}</Button>} />
        <div className="gallery-teaser">
          {gallery.slice(0, 5).map((g, i) => (
            <a key={i} href="#gallery" className={i === 0 ? 'big' : ''}>
              <PhotoTile image={g.image} caption={tx(g.caption) ?? t('gallery.soon')} tone={g.tone} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
