import React, { useEffect, useState, useRef } from 'react';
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
  X,
  Phone,
  MessageCircle
} from 'lucide-react';
import { fetchPublishedListingById } from '../lib/listings';

export default function PropertyDetails({ lang, t, intl }) {
  const id = window.location.pathname.split('/').pop();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const touchStartX = useRef(0);
  const pinchStartDistance = useRef(0);
const initialZoom = useRef(1);
  const [zoom, setZoom] = useState(1);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [showContactOptions, setShowContactOptions] = useState(false);

useEffect(() => {
  console.log('Active gallery image:', activeImage + 1);
}, [activeImage]);
  const [isFullscreen, setIsFullscreen] = useState(false);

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
  const nextImage = () => {
  setActiveImage((prev) => (prev + 1) % propertyImages.length);
  setZoom(1);
  setZoomPosition({ x: 0, y: 0 });
};

const prevImage = () => {
  setActiveImage(
    (prev) => (prev - 1 + propertyImages.length) % propertyImages.length
  );
  setZoom(1);
  setZoomPosition({ x: 0, y: 0 });
};


const handleTouchStart = (e) => {
  if (e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;

    pinchStartDistance.current = Math.sqrt(dx * dx + dy * dy);
    initialZoom.current = zoom;
  } else if (e.touches.length === 1) {
    touchStartX.current = e.touches[0].clientX;
  }
};

const handleTouchMove = (e) => {
  if (e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    const scale = initialZoom.current * (distance / pinchStartDistance.current);

    setZoom(Math.min(Math.max(scale, 1), 3));
  }
};

const handleTouchEnd = (e) => {
  if (zoom > 1) return;

  if (e.changedTouches.length === 1) {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextImage();
      } else {
        prevImage();
      }
    }
  }
};

  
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
  
<div
  className="property-details-image"
  onTouchStart={handleTouchStart}
  onTouchMove={handleTouchMove}
  onTouchEnd={handleTouchEnd}
>
  {mainImage && (
  <img
    src={mainImage}
    alt={listing.title}
    onClick={() => setIsFullscreen(true)}
    style={{
      transform: `scale(${zoom}) translate(${zoomPosition.x}px, ${zoomPosition.y}px)`,
      transition: zoom === 1 ? 'transform 0.3s ease' : 'none',
      touchAction: 'none',
    }}
  />
)}

  {propertyImages.length > 1 && (
    <>
      <button
        type="button"
        className="gallery-arrow gallery-prev"
        onClick={prevImage}
        aria-label="Previous image"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        type="button"
        className="gallery-arrow gallery-next"
        onClick={nextImage}
        aria-label="Next image"
      >
        <ChevronRight size={24} />
      </button>

      <div className="gallery-counter">
  {propertyImages.length > 0
    ? `${(activeImage % propertyImages.length) + 1} / ${propertyImages.length}`
    : '0 / 0'}
</div>
    </>
  )}

  <button
    type="button"
    className="gallery-expand"
    onClick={() => setIsFullscreen(true)}
    aria-label="View fullscreen"
  >
    <Expand size={20} />
  </button>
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

  {listing.phone && (
    <div className="phone-contact">
      <button
        type="button"
        className="phone-contact-button"
        onClick={() => setShowContactOptions(!showContactOptions)}
      >
        <Phone size={18} />
        Phone: {listing.phone}
      </button>

      {showContactOptions && (
        <div className="phone-contact-options">
          <a
            className="contact-option call-option"
            href={`tel:${listing.phone}`}
          >
            <Phone size={20} />
            <span>Call</span>
          </a>

          <a
            className="contact-option whatsapp-option"
            href={`https://wa.me/${listing.phone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} />
            <span>WhatsApp</span>
          </a>

          <a
            className="contact-option viber-option"
            href={`viber://chat?number=${encodeURIComponent(listing.phone)}`}
          >
            <MessageCircle size={20} />
            <span>Viber</span>
          </a>
        </div>
      )}
    </div>
  )}


            {listing.heatingType && (
  <p>
    Heating: {listing.heatingType
      .split(',')
      .map((value) => {
        const heatingLabels = {
          central: 'Central',
          electric: 'Electric',
          gas: 'Gas',
          underfloor: 'Underfloor',
          heat_pump: 'Heat Pump',
          other: 'Other',
        };

        return heatingLabels[value] || value;
      })
      .join(' + ')}
  </p>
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
   
      {isFullscreen && mainImage && (
        <div
  className="gallery-fullscreen"
  onClick={() => setIsFullscreen(false)}
  onTouchStart={handleTouchStart}
  onTouchEnd={handleTouchEnd}
>
          <button
            type="button"
            className="gallery-close"
            onClick={() => setIsFullscreen(false)}
            aria-label="Close fullscreen"
          >
            <X size={28} />
          </button>

          
{propertyImages.length > 1 && (
  <>
    <button
      type="button"
      className="gallery-arrow gallery-prev"
      onClick={(e) => {
        e.stopPropagation();
        prevImage();
      }}
      aria-label="Previous image"
    >
      <ChevronLeft size={30} />
    </button>

    <button
      type="button"
      className="gallery-arrow gallery-next"
      onClick={(e) => {
        e.stopPropagation();
        nextImage();
      }}
      aria-label="Next image"
    >
      <ChevronRight size={30} />
    </button>
  </>
)}

<div className="gallery-counter">
  {propertyImages.length > 0
    ? `${(activeImage % propertyImages.length) + 1} / ${propertyImages.length}`
    : '0 / 0'}
</div>


          <img
  src={mainImage}
  alt={listing.title}
  onClick={(e) => e.stopPropagation()}
  onTouchStart={handleTouchStart}
  onTouchMove={handleTouchMove}
  onTouchEnd={handleTouchEnd}
  style={{
    transform: `scale(${zoom}) translate(${zoomPosition.x}px, ${zoomPosition.y}px)`,
    transition: zoom === 1 ? 'transform 0.3s ease' : 'none',
    touchAction: 'none',
  }}
/>
        </div>
      )}
    </main>
  );
}
