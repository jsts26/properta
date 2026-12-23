import PropertyDetails from './components/PropertyDetails';
import AdminDashboard from './components/AdminDashboard';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedListings, { PopularCities, AgenciesOwners, StatsStrip } from './components/Sections';
import Favorites from './components/Favorites';
import Footer from './components/Footer';
import SignInModal from './components/SignInModal';
import ListPropertyModal from './components/ListPropertyModal';
import ConnectionStatus from './components/ConnectionStatus';
import { translations, LANGUAGES } from './i18n';
import { fetchPublishedListings } from './lib/listings';
import { onAuthChange, fetchProfile, signOut } from './lib/auth';
import './App.css';

const DEFAULT_LANG = 'mk';

function getInitialLang() {
  const saved = localStorage.getItem('properta-lang');
  if (saved && translations[saved]) return saved;
  return DEFAULT_LANG;
}

function App() {
  const path = window.location.pathname;
  const propertyId = path.startsWith('/property/')
    ? path.split('/').pop()
    : null;
  const [lang, setLang] = useState(getInitialLang);
  const [modal, setModal] = useState(null); // null | 'signin' | 'post'
  const [showFavorites, setShowFavorites] = useState(false);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);

  // listings: null = loading, array = ready
  const [listings, setListings] = useState(null);
  const [listingsError, setListingsError] = useState(null); // 'config' | 'error' | null

  const dir = LANGUAGES.find((l) => l.code === lang)?.dir || 'ltr';
  const intl = LANGUAGES.find((l) => l.code === lang)?.intl || 'mk-MK';
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem('properta-lang', lang);
  }, [lang, dir]);

  useEffect(() => {
    const unsubscribe = onAuthChange((sess) => {
      setSession(sess);
      if (!sess?.user) {
        setProfile(null);
        return;
      }
      fetchProfile(sess.user.id).then((p) => setProfile(p));
    });
    return unsubscribe;
  }, []);

  const loadListings = useCallback(() => {
    setListings(null);
    setListingsError(null);
    fetchPublishedListings().then((res) => {
      if (res.ok) setListings(res.listings);
      else setListingsError(res.code);
    });
  }, []);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

  const handleSignOut = useCallback(async () => {
    await signOut();
    setProfile(null);
  }, []);

  // Admin features only when the DATABASE profile role is exactly 'admin'.
  const isAdmin = profile?.role === 'admin';

  const [filters, setFilters] = useState({
  mode: 'rent',
  city: 'all',
  area: 'all',
  neighborhood: 'all',
  type: 'all',
  minPrice: '',
  maxPrice: '',
  minArea: '',
  maxArea: '',
  bedrooms: 'all',
  bathrooms: 'all',
  floorNumber: 'all',
  heatingType: 'all',
  furnishingStatus: 'all',
  hasParking: 'all',
  parkingType: 'all',
  hasStorage: 'all',
});

  const allListings = listings || [];
  console.log('Listings data:', allListings);
  const counts = useMemo(
    () =>
      allListings.reduce(
        (acc, l) => {
          acc[l.mode] += 1;
          return acc;
        },
        { rent: 0, sale: 0 }
      ),
    [allListings]
  );

  const results = useMemo(() => {
    
  let out = allListings.filter((l) => l.mode === filters.mode);

  if (filters.city !== 'all') out = out.filter((l) => l.city === filters.city);
  if (filters.neighborhood && filters.neighborhood !== 'all') {
  out = out.filter((l) => l.neighborhood === filters.neighborhood);
}
  if (filters.type !== 'all') out = out.filter((l) => l.type === filters.type);

  if (filters.minPrice !== '') out = out.filter((l) => l.price >= Number(filters.minPrice));
  if (filters.maxPrice !== '') out = out.filter((l) => l.price <= Number(filters.maxPrice));

  if (filters.minArea !== '') out = out.filter((l) => l.area != null && l.area >= Number(filters.minArea));
  if (filters.maxArea !== '') out = out.filter((l) => l.area != null && l.area <= Number(filters.maxArea));

  if (filters.bedrooms !== 'all') out = out.filter((l) => Number(l.rooms) >= Number(filters.bedrooms));
  if (filters.bathrooms !== 'all') out = out.filter((l) => Number(l.bathrooms) >= Number(filters.bathrooms));

  if (filters.floorNumber !== 'all') out = out.filter((l) => Number(l.floorNumber) === Number(filters.floorNumber));
  if (filters.heatingType !== 'all') out = out.filter((l) => l.heatingType === filters.heatingType);
  if (filters.furnishingStatus !== 'all') out = out.filter((l) => l.furnishingStatus === filters.furnishingStatus);

  if (filters.hasParking !== 'all') {
    out = out.filter((l) => String(l.hasParking) === filters.hasParking);
  }
  if (filters.parkingType !== 'all') out = out.filter((l) => l.parkingType === filters.parkingType);
  if (filters.hasStorage !== 'all') {
    out = out.filter((l) => String(l.hasStorage) === filters.hasStorage);
  }

  return out;
}, [allListings, filters]);

  const handleSearch = () => {
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReset = () => {
  setFilters({
    mode: 'rent',
    city: 'all',
    area: 'all',
    neighborhood: 'all',
    type: 'all',
    minPrice: '',
    maxPrice: '',
    minArea: '',
    maxArea: '',
    bedrooms: 'all',
    bathrooms: 'all',
    floorNumber: 'all',
    heatingType: 'all',
    furnishingStatus: 'all',
    hasParking: 'all',
    parkingType: 'all',
    hasStorage: 'all',
  });
};

  if (propertyId) {
  return (
    <PropertyDetails
      lang={lang}
      t={t}
      intl={intl}
    />
  );
}

return (
    <div className="app">
      <Navbar
        t={t}
        onModeChange={(mode) => setFilters((prev) => ({ ...prev, mode }))}
        onFavorites={() => setShowFavorites(true)}
        lang={lang}
        onLangChange={setLang}
        session={session}
        profile={profile}
        isAdmin={isAdmin}
        onSignIn={() => setModal('signin')}
        onPost={() => setModal('post')}
        onSignOut={handleSignOut}
      />
      <ConnectionStatus lang={lang} />
      {isAdmin && <AdminDashboard lang={lang} />}
      {showFavorites ? (
  <Favorites
    listings={listings || []}
    t={t}
    intl={intl}
    onBack={() => setShowFavorites(false)}
  />
) : (
  <>
    <Hero
      t={t}
      filters={filters}
      onFiltersChange={setFilters}
      onSearch={handleSearch}
      counts={counts}
    />
    <main>
      <div id="listings-section">
        <FeaturedListings
          t={t}
          intl={intl}
          status={listingsError ? 'error' : listings === null ? 'loading' : 'ready'}
          errorKind={listingsError}
          results={results}
          onReset={handleReset}
          onRetry={loadListings}
        />
      </div>
      <StatsStrip t={t} />
      <PopularCities t={t} intl={intl} />
      <AgenciesOwners t={t} intl={intl} />
    </main>
  </>
)}
      <Footer
  t={t}
  lang={lang}
  onLangChange={setLang}
  onModeChange={(mode) => setFilters((prev) => ({ ...prev, mode }))}
/>
      {modal === 'signin' && !session && <SignInModal t={t} onClose={() => setModal(null)} />}
      {modal === 'post' && <ListPropertyModal t={t} lang={lang} onClose={() => setModal(null)} />}
    </div>
  );
}

export default App;
