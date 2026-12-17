import { BedDouble, Bath, Maximize, MapPin, BadgeCheck, Heart } from 'lucide-react';

export default function PropertyCard({ listing, t, intl }) {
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
        <img src={listing.image} alt={t.types[listing.type]} loading="lazy" />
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
  className="prop-fav"
  aria-label="Favorite"
  onClick={(e) => e.stopPropagation()}
>
          <Heart size={18} />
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
