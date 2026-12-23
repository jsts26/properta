import { BedDouble, Bath, Maximize, MapPin, BadgeCheck, Heart } from 'lucide-react';

import { useState } from 'react';
export default function PropertyCard({ listing, t, intl }) {
  const [isFavorite, setIsFavorite] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('properta-favorites') || '[]');
    return saved.includes(listing.id);
  });

  const toggleFavorite = (e) => {
    e.stopPropagation();

    const saved = JSON.parse(localStorage.getItem('properta-favorites') || '[]');

    const updated = isFavorite
      ? saved.filter((id) => id !== listing.id)
      : [...saved, listing.id];

    localStorage.setItem('properta-favorites', JSON.stringify(updated));
    setIsFavorite(!isFavorite);
  };
  const fmt = new Intl.NumberFormat(intl, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  });
const openDetails = () => {
  window.location.href = `/property/${listing.id}`;
};
  return (
    <article className="prop-card" onClick={openDetails}>
      <div className="prop-media">
        <img
  src={listing.image}
  alt={`${t.types[listing.type]} - ${listing.placeLabel || t.places[listing.place]}`}
  loading="lazy"
  onError={(e) => {
    e.currentTarget.src = '/images/property-placeholder.jpg';
  }}
/>
        <span className={`prop-badge ${listing.mode}`}>
          {listing.mode === 'rent' ? t.nav.rent : t.nav.sale}
        </span>
        {listing.verified && (
          <span className="prop-verified">
            <BadgeCheck size={14} strokeWidth={2.4} />
            {t.card.verified}
          </span>
        )}
        <button
  type="button"
  className={`prop-fav ${isFavorite ? 'active' : ''}`}
  aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
  onClick={toggleFavorite}
>
  <Heart
    size={18}
    fill={isFavorite ? 'currentColor' : 'none'}
  />
</button>
      </div>

      <div className="prop-body">
        <p className="prop-loc">
          <MapPin size={14} strokeWidth={2.2} />
          {listing.placeLabel || t.places[listing.place]}
        </p>
        <h3 className="prop-type">{t.types[listing.type]}</h3>

        <div className="prop-specs">
          <span>
            <BedDouble size={16} strokeWidth={2} />
            {listing.rooms} {t.card.rooms}
          </span>
          <span>
            <Maximize size={16} strokeWidth={2} />
            {listing.area} {t.card.area}
          </span>
        </div>
      </div>

      <div className="prop-footer">
        <strong className="prop-price">
          {fmt.format(listing.price)}
          {listing.mode === 'rent' && <em>{t.card.perMonth}</em>}
        </strong>
      </div>
    </article>
  );
}
