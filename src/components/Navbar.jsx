import { useState } from 'react';
import { LogOut, ChevronDown } from 'lucide-react';

export default function Navbar({
  t,
  onModeChange,
  onFavorites,
  lang,
  onLangChange,
  session,
  profile,
  isAdmin,
  onSignIn,
  onPost,
  onSignOut,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const displayName = profile?.full_name || session?.user?.email || '';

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
          <span className="brand-text">PROPERTA</span>
        </a>

        
<nav className="nav-links" aria-label="Main">
  <a href="#home">{t.nav.home}</a>

  <a
    href="#listings-section"
    onClick={() => onModeChange('rent')}
  >
    {t.nav.rent}
  </a>

  <a
    href="#listings-section"
    onClick={() => onModeChange('sale')}
  >
    {t.nav.sale}
  </a>
<a href="#favorites" onClick={onFavorites}>
  ♥ {t.favorites?.title || 'My Favorites'}
</a>

  <a href="#agencies">{t.nav.agencies}</a>
  <a href="#contact">{t.nav.contact}</a>
</nav>


        <div className="nav-actions">
          <div className="select-wrap lang-select">
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => onLangChange(e.target.value)}
            >
              {['mk', 'tr', 'sq', 'en', 'ar'].map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()}
                </option>
              ))}
            </select>
            <Chevron />
          </div>

          {session ? (
            <div className="user-menu">
              <button
                type="button"
                className="btn btn-ghost user-chip"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
              >
                <span className="user-name">{displayName}</span>
                {isAdmin && <span className="user-role-badge">{t.nav.adminBadge}</span>}
                <ChevronDown size={14} />
              </button>
              {menuOpen && (
                <div className="user-dropdown" role="menu">
                  {isAdmin && (
                    <button type="button" className="user-dropdown-item" role="menuitem" onClick={() => setMenuOpen(false)}>
                      {t.nav.adminPanel}
                    </button>
                  )}
                  <button type="button" className="user-dropdown-item user-dropdown-signout" role="menuitem" onClick={() => { setMenuOpen(false); onSignOut(); }}>
                    <LogOut size={15} />
                    {t.nav.signOut}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={onSignIn}>{t.nav.signIn}</button>
          )}

          <button type="button" className="btn btn-gold" onClick={onPost}>{t.nav.post}</button>
        </div>
      </div>
    </header>
  );
}

function Chevron() {
  return (
    <svg className="select-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
