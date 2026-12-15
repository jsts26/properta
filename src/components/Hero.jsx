import { Search } from 'lucide-react';
import { LISTINGS } from '../data';

const CITY_KEYS = ['skopje', 'ohrid', 'tetovo', 'gostivar'];
const TYPE_KEYS = ['apartment', 'house', 'office', 'shop', 'land'];

export default function Hero({ t, filters, onFiltersChange, onSearch }) {
  const set = (key) => (e) => onFiltersChange({ ...filters, [key]: e.target.value });

  const counts = LISTINGS.reduce(
    (acc, l) => {
      acc[l.mode] += 1;
      return acc;
    },
    { rent: 0, sale: 0 }
  );

  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <span className="hero-badge">{t.hero.badge}</span>
        <h1 className="hero-title">{t.hero.title}</h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>

        <div className="search-card">
          <div className="mode-toggle" role="group" aria-label={t.search.type}>
            {['rent', 'sale'].map((mode) => (
              <button
                key={mode}
                type="button"
                className={filters.mode === mode ? 'mode-btn active' : 'mode-btn'}
                onClick={() => onFiltersChange({ ...filters, mode })}
              >
                {mode === 'rent' ? t.search.rent : t.search.buy}
                <span className="mode-count">{counts[mode]}</span>
              </button>
            ))}
          </div>

          <div className="search-fields">
            <label className="field">
              <span className="field-label">{t.search.city}</span>
              <select value={filters.city} onChange={set('city')}>
                <option value="all">{t.search.allCities}</option>
                {CITY_KEYS.map((c) => (
                  <option key={c} value={c}>{t.cities[c]}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field-label">{t.search.type}</span>
              <select value={filters.type} onChange={set('type')}>
                <option value="all">{t.search.allTypes}</option>
                {TYPE_KEYS.map((tp) => (
                  <option key={tp} value={tp}>{t.types[tp]}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field-label">{t.search.minPrice}</span>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={filters.minPrice}
                onChange={set('minPrice')}
              />
            </label>

            <label className="field">
              <span className="field-label">{t.search.maxPrice}</span>
              <input
                type="number"
                min="0"
                placeholder="500000"
                value={filters.maxPrice}
                onChange={set('maxPrice')}
              />
            </label>

            <button type="button" className="btn btn-gold search-btn" onClick={onSearch}>
              <Search size={18} strokeWidth={2.4} />
              <span>{t.search.button}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
