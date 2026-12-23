
import { useState, useEffect } from 'react';
import PropertyCard from './PropertyCard';

export default function Favorites({ listings, t, intl, onBack }) {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('properta-favorites') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const syncFavorites = () => {
      try {
        setFavoriteIds(
          JSON.parse(localStorage.getItem('properta-favorites') || '[]')
        );
      } catch {
        setFavoriteIds([]);
      }
    };

    window.addEventListener('storage', syncFavorites);
    return () => window.removeEventListener('storage', syncFavorites);
  }, []);

  const favoriteListings = (listings || []).filter((listing) =>
    favoriteIds.includes(listing.id)
  );

  const removeFavorite = (id) => {
    const updated = favoriteIds.filter((favoriteId) => favoriteId !== id);
    localStorage.setItem('properta-favorites', JSON.stringify(updated));
    setFavoriteIds(updated);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">{t.favorites?.title || 'My Favorites'} ♥</h2>
          
  <button
  type="button"
  onClick={onBack}
  style={{
    display: 'inline-block',
    padding: '12px 24px',
    background: '#12304a',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
  }}
>
  {t.favorites?.back || 'Back to Listings'}
</button>
        </div>

        {favoriteListings.length > 0 ? (
          <div className="grid-3">
            {favoriteListings.map((listing) => (
              <div key={listing.id}>
                <PropertyCard listing={listing} t={t} intl={intl} />
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => removeFavorite(listing.id)}
                >
                  {t.favorites?.remove || 'Remove from Favorites'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{t.favorites?.empty || 'No favorite properties saved yet.'}</p>
          </div>
        )}
      </div>
    </section>
  );
}
