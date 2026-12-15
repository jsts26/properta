import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedListings, { PopularCities, AgenciesOwners, StatsStrip } from './components/Sections';
import Footer from './components/Footer';
import SignInModal from './components/SignInModal';
import ListPropertyModal from './components/ListPropertyModal';
import ConnectionStatus from './components/ConnectionStatus';
import { translations, LANGUAGES } from './i18n';
import { LISTINGS } from './data';
import './App.css';

const DEFAULT_LANG = 'mk';

function getInitialLang() {
  const saved = localStorage.getItem('properta-lang');
  if (saved && translations[saved]) return saved;
  return DEFAULT_LANG;
}

function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [results, setResults] = useState(LISTINGS);
  const [modal, setModal] = useState(null); // null | 'signin' | 'post'

  const dir = LANGUAGES.find((l) => l.code === lang)?.dir || 'ltr';
  const intl = LANGUAGES.find((l) => l.code === lang)?.intl || 'mk-MK';
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem('properta-lang', lang);
  }, [lang, dir]);

  const [filters, setFilters] = useState({
    mode: 'rent',
    city: 'all',
    type: 'all',
    minPrice: '',
    maxPrice: '',
  });

  const handleSearch = () => {
    let out = LISTINGS.filter((l) => l.mode === filters.mode);
    if (filters.city !== 'all') out = out.filter((l) => l.city === filters.city);
    if (filters.type !== 'all') out = out.filter((l) => l.type === filters.type);
    if (filters.minPrice) out = out.filter((l) => l.price >= Number(filters.minPrice));
    if (filters.maxPrice) out = out.filter((l) => l.price <= Number(filters.maxPrice));
    setResults(out);
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReset = () => {
    setFilters({ mode: 'rent', city: 'all', type: 'all', minPrice: '', maxPrice: '' });
    setResults(LISTINGS);
  };

  return (
    <div className="app">
      <Navbar t={t} lang={lang} onLangChange={setLang} onSignIn={() => setModal('signin')} onPost={() => setModal('post')} />
      <ConnectionStatus lang={lang} />
      <Hero t={t} filters={filters} onFiltersChange={setFilters} onSearch={handleSearch} />
      <main>
        <FeaturedListings t={t} intl={intl} results={results} onReset={handleReset} />
        <StatsStrip t={t} />
        <PopularCities t={t} intl={intl} />
        <AgenciesOwners t={t} intl={intl} />
      </main>
      <Footer t={t} lang={lang} onLangChange={setLang} />
      {modal === 'signin' && <SignInModal t={t} onClose={() => setModal(null)} />}
      {modal === 'post' && <ListPropertyModal t={t} lang={lang} onClose={() => setModal(null)} />}
    </div>
  );
}

export default App;
