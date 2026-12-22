import { Image } from 'lucide-react';

// Shows a photo, or a coloured placeholder with the caption until a photo is added.
export default function PhotoTile({ image, caption, tone = 1, onClick }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag className={`photo tone-${tone}`} onClick={onClick} type={onClick ? 'button' : undefined}>
      {image ? <img src={image} alt={caption} loading="lazy" /> : <Image size={34} aria-hidden="true" />}
      <span className="photo-cap">{caption}</span>
    </Tag>
  );
}
