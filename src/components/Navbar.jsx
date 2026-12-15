export default function Navbar({ t, lang, onLangChange }) {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#home">
          <span className="brand-mark">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11 12 4l9 7" />
              <path d="M5 10v10h14V10" />
              <path d="M10 20v-6h4v6" />
            </svg>
          </span>
          <span className="brand-text">Properta <span className="brand-accent">Finder AI</span></span>
        </a>

        <nav className="nav-links" aria-label="Main">
          <a href="#home">{t.nav.home}</a>
          <a href="#rent">{t.nav.rent}</a>
          <a href="#sale">{t.nav.sale}</a>
          <a href="#agencies">{t.nav.agencies}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>

        <div className="nav-actions">
          <div className="lang-select">
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => onLangChange(e.target.value)}
            >
              {['mk', 'sq', 'en', 'ar'].map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
          <a className="btn btn-ghost" href="#signin">{t.nav.signIn}</a>
          <a className="btn btn-gold" href="#post">{t.nav.post}</a>
        </div>
      </div>
    </header>
  );
}
