
import { Search } from 'lucide-react';

const CITY_KEYS = [
  'skopje',
  'bitola',
  'kumanovo',
  'prilep',
  'tetovo',
  'veles',
  'stip',
  'ohrid',
  'gostivar',
  'strumica',
  'kavadarci',
  'kocani',
  'kicevo',
  'struga',
  'radovish',
  'gevgelija',
  'debar',
  'krivaPalanka',
  'svetinikole',
  'negotino',
  'delchevo',
  'vinica',
  'resen',
  'probistip',
  'berovo',
  'kratovo',
  'krushevo',
  'makedonskiBrod',
  'valandovo',
  'demirHisar',
];
  const SKOPJE_AREA_KEYS = [
  'all',
  'aerodrom',
  'aracinovo',
  'autokomanda',
  'butel',
  'chair',
  'chucherSandevo',
  'gaziBaba',
  'gjorchePetrov',
  'ilinden',
  'karpos',
  'kiselaVoda',
  'petrovec',
  'saraj',
  'shutoOrizari',
  'skopjeCenter',
  'sopishte',
  'studenichani',
  'zelenikovo',
];
const getAreaOptions = (city, t) => {
  if (city === 'skopje') {
    const areas = SKOPJE_AREA_KEYS
      .filter((area) => area !== 'all')
      .map((area) => [area, t.areas[area]])
      .sort((a, b) => a[1].localeCompare(b[1]));

    return [['all', t.areas.all], ...areas];
  }

  return [];
};
const TYPE_KEYS = ['apartment', 'house', 'office', 'shop', 'land'];

function Chevron() {
  return (
    <svg className="select-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Hero({ t, filters, onFiltersChange, onSearch, counts = { rent: 0, sale: 0 } }) {
  const set = (key) => (e) => {
  const value = e.target.value;
  console.log('Filter changed:', key, value);

  if (key === 'city') {
    onFiltersChange({
      ...filters,
      city: value,
area: 'all',
neighborhood: 'all',
    });
  } else {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  }
};

  const selectField = (key, label, options) => (
    <label className="field" key={key}>
      <span className="field-label">{label}</span>
      <div className="select-wrap">
        <select value={filters[key]} onChange={set(key)}>
          {options.map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
        <Chevron />
      </div>
    </label>
  );

  const numberField = (key, label, placeholder = '0') => (
    <label className="field" key={key}>
      <span className="field-label">{label}</span>
      <input
        type="number"
        min="0"
        placeholder={placeholder}
        value={filters[key]}
        onChange={set(key)}
      />
    </label>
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
            <div className="mode-toggle" role="group" aria-label={t.search.type}>
  <button
    type="button"
    className={filters.mode === 'rent' ? 'mode-btn active' : 'mode-btn'}
    onClick={() => {
      onFiltersChange({ ...filters, mode: 'rent' });
    }}
  >
    {t.search.rent}
    <span className="mode-count">{counts.rent}</span>
  </button>

  <button
    type="button"
    className={filters.mode === 'sale' ? 'mode-btn active' : 'mode-btn'}
    onClick={() => {
      onFiltersChange({ ...filters, mode: 'sale' });
    }}
  >
    {t.search.buy}
    <span className="mode-count">{counts.sale}</span>
  </button>
</div>

          </div>

          <div className="search-fields">
            {selectField('city', t.search.city, [
  ['all', t.cities.all],
  ...CITY_KEYS.map((c) => [c, t.cities[c]]),
])}

{filters.city === 'skopje' &&
  selectField(
    'neighborhood',
    t.search.area,
    getAreaOptions(filters.city, t)
  )}

            {selectField('type', t.search.type, [
              ['all', t.search.allTypes],
              ...TYPE_KEYS.map((tp) => [tp, t.types[tp]]),
            ])}

            {numberField('minPrice', t.search.minPrice)}
            {numberField('maxPrice', t.search.maxPrice, '500000')}

            {numberField('minArea', t.search.minArea)}
            {numberField('maxArea', t.search.maxArea, '500')}

            {selectField('bedrooms', t.search.bedrooms, [
              ['all', t.search.any],
              ['1', '1+'],
              ['2', '2+'],
              ['3', '3+'],
              ['4', '4+'],
              ['5', '5+'],
            ])}

            {selectField('bathrooms', t.search.bathrooms, [
              ['all', t.search.any],
              ['1', '1+'],
              ['2', '2+'],
              ['3', '3+'],
              ['4', '4+'],
            ])}

            {selectField('floorNumber', t.search.floor, [
              ['all', t.search.anyFloor],
              ...Array.from({ length: 31 }, (_, i) => [
                String(i),
                i === 0 ? t.search.groundFloor : String(i),
              ]),
            ])}

            {selectField('heatingType', t.search.heating, [
              ['all', t.search.any],
              ['central', t.search.central],
              ['electric', t.search.electric],
              ['gas', t.search.gas],
              ['underfloor', t.search.underfloor],
              ['heat_pump', t.search.heatPump],
              ['other', t.search.other],
            ])}

            {selectField('furnishingStatus', t.search.furnishing, [
              ['all', t.search.any],
              ['furnished', t.search.furnished],
              ['semi_furnished', t.search.semiFurnished],
              ['unfurnished', t.search.unfurnished],
            ])}

            {selectField('hasParking', t.search.parking, [
              ['all', t.search.any],
              ['true', t.search.yes],
              ['false', t.search.no],
            ])}

            {filters.hasParking === 'true' &&
              selectField('parkingType', t.search.parkingType, [
                ['all', t.search.any],
                ['indoor', t.search.indoor],
                ['outdoor', t.search.outdoor],
              ])}

            {selectField('hasStorage', t.search.storage, [
              ['all', t.search.any],
              ['true', t.search.yes],
              ['false', t.search.no],
            ])}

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
