import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Expand,
  X
} from 'lucide-react';
import { fetchPublishedListingById } from '../lib/listings';

export default function PropertyDetails({ lang, t, intl }) {
  const id = window.location.pathname.split('/').pop();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    fetchPublishedListingById(id).then((res) => {
      if (res.ok) setListing(res.listing);
      else setError(true);
      setLoading(false);
    });
  }, [id]);

  const fmt = new Intl.NumberFormat(intl, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  });

  if (loading) {
    return <div className="property-details-message">Loading property...</div>;
  }
  const propertyImages = listing?.images?.length
  ? listing.images
  : listing?.image
    ? [listing.image]
    : [];

const mainImage = propertyImages[activeImage];
  
  if (error || !listing) {
    return (
      <div className="property-details-message">
        <p>Property not found or unavailable.</p>
        <button onClick={() => (window.location.href = '/')}>
          Back to listings
        </button>
      </div>
    );
  }

  return (
    <main className="property-details">
      <button
        className="property-back"
        onClick={() => (window.location.href = '/')}
      >
        <ArrowLeft size={18} />
        Back to listings
      </button>

      <div className="property-details-gallery">
  <div className="property-details-image">
    {mainImage && (
      <img src={mainImage} alt={listing.title} />
    )}
  </div>

  {propertyImages.length > 1 && (
    <div className="property-details-thumbnails">
      {propertyImages.map((image, index) => (
        <button
          key={index}
          type="button"
          className={`property-details-thumbnail ${
            activeImage === index ? 'active' : ''
          }`}
          onClick={() => setActiveImage(index)}
        >
          <img src={image} alt={`${listing.title} ${index + 1}`} />
        </button>
      ))}
    </div>
  )}
</div>

      <div className="property-details-content">
        <p className="property-details-location">
          <MapPin size={16} />
          {listing.placeLabel}
        </p>

        <h1>{listing.title || t.types[listing.type]}</h1>

        {listing.verified && (
          <span className="property-details-verified">
            <BadgeCheck size={16} />
            {t.card.verified}
          </span>
        )}

        <h2 className="property-details-price">
          {fmt.format(listing.price)}
          {listing.mode === 'rent' && <span>{t.card.perMonth}</span>}
        </h2>

        <div className="property-details-specs">
          {listing.rooms != null && (
            <div>
              <BedDouble size={20} />
              {listing.rooms} {t.card.rooms}
            </div>
          )}

          {listing.bathrooms != null && (
            <div>
              <Bath size={20} />
              {listing.bathrooms} {t.card.bathrooms || 'Bathrooms'}
            </div>
          )}

          {listing.area != null && (
            <div>
              <Maximize size={20} />
              {listing.area} {t.card.area}
            </div>
          )}
        </div>

        <h3>Property details</h3>

        <div className="property-details-list">
          {listing.floorNumber != null && (
            <p>Floor: {listing.floorNumber}</p>
          )}

          {listing.heatingType && (
            <p>Heating: {listing.heatingType}</p>
          )}

          {listing.furnishingStatus && (
            <p>Furnishing: {listing.furnishingStatus}</p>
          )}

          <p>Parking: {listing.hasParking ? 'Yes' : 'No'}</p>

          {listing.parkingType && (
            <p>Parking type: {listing.parkingType}</p>
          )}

          <p>Storage: {listing.hasStorage ? 'Yes' : 'No'}</p>
        </div>
      </div>
    </main>
  );
}