import { ArrowRight, Building2, UserRound, Star, MapPin } from 'lucide-react';
import PropertyCard from './PropertyCard';
import { LISTINGS, CITIES, PARTNERS } from '../data';

export default function FeaturedListings({ t, intl, results, onReset }) {
  return (
    <section className="section" id="listings">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">{t.featured.title}</h2>
            <p className="section-sub">
              {results.length} {t.featured.results}
            </p>
          </div>
          <a className="btn btn-outline" href="#all">
            {t.featured.viewAll}
            <ArrowRight size={16} className="flip-rtl" />
          </a>
        </div>

        {results.length ? (
          <div className="grid-3">
            {results.map((l) => (
              <PropertyCard key={l.id} listing={l} t={t} intl={intl} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{t.featured.empty}</p>
            <button type="button" className="btn btn-outline" onClick={onReset}>
              {t.featured.reset}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function StatsStrip({ t }) {
  return (
    <section className="stats-strip">
      <div className="container stats-grid">
        {t.stats.map((s) => (
          <div key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PopularCities({ t, intl }) {
  const fmt = (n) =>
    new Intl.NumberFormat(intl, { maximumFractionDigits: 0 }).format(n);

  return (
    <section className="section section-alt" id="cities">
      <div className="container">
        <div className="section-head center">
          <div>
            <h2 className="section-title">{t.citiesSection.title}</h2>
            <p className="section-sub">{t.citiesSection.subtitle}</p>
          </div>
        </div>

        <div className="grid-4 cities-grid">
          {CITIES.map((c) => (
            <a key={c.slug} className="city-card" href={`#city-${c.slug}`}>
              <img src={c.image} alt={t.cities[c.slug]} loading="lazy" />
              <div className="city-info">
                <h3>{t.cities[c.slug]}</h3>
                <p>
                  {fmt(c.count)} {t.citiesSection.properties}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AgenciesOwners({ t, intl }) {
  return (
    <section className="section" id="agencies">
      <div className="container">
        <div className="section-head center">
          <div>
            <h2 className="section-title">{t.agenciesSection.title}</h2>
            <p className="section-sub">{t.agenciesSection.subtitle}</p>
          </div>
        </div>

        <div className="grid-3 partners-grid">
          {PARTNERS.map((p) => (
            <div key={p.id} className="partner-card">
              <div className="partner-avatar">{p.initials}</div>
              <div className="partner-info">
                <h3>{p.name}</h3>
                <p className="partner-meta">
                  <span className="partner-kind">
                    {p.kind === 'agency'
                      ? <Building2 size={13} strokeWidth={2.2} />
                      : <UserRound size={13} strokeWidth={2.2} />}
                    {p.kind === 'agency' ? t.agenciesSection.agency : t.agenciesSection.owner}
                  </span>
                  <span className="partner-city">
                    <MapPin size={12} strokeWidth={2.2} />
                    {t.cities[p.city]}
                  </span>
                </p>
              </div>
              <div className="partner-stats">
                <span className="partner-rating">
                  <Star size={13} strokeWidth={2.4} />
                  {p.rating.toFixed(1)}
                </span>
                <span className="partner-count">
                  {p.listings} {t.agenciesSection.listings}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
