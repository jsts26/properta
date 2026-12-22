import { Mail, Phone, MapPin } from 'lucide-react';
import { LANGUAGES } from '../i18n';

export default function Footer({ t, lang, onLangChange, onModeChange }) {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand-text footer-logo">Properta</span>
          <p>{t.footer.about}</p>
          <p className="footer-address">
            <MapPin size={14} strokeWidth={2.2} />
            {t.footer.address}
          </p>
        </div>

        <div>
          <h4>{t.footer.quickLinks}</h4>
          <ul>
            <li>
  <a
    href="#listings-section"
    onClick={() => onModeChange('rent')}
  >
    {t.nav.rent}
  </a>
</li>

<li>
  <a
    href="#listings-section"
    onClick={() => onModeChange('sale')}
  >
    {t.nav.sale}
  </a>
</li>
            <li><a href="#agencies">{t.nav.agencies}</a></li>
          </ul>
        </div>

        <div>
          <h4>{t.footer.contact}</h4>
          <ul>
            <li>
              <Phone size={14} strokeWidth={2.2} />
              <a href="tel:+3892000000" dir="ltr">+389 2 000 0000</a>
            </li>
            <li>
              <Mail size={14} strokeWidth={2.2} />
              <a href="mailto:info@properta.mk">info@properta.mk</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>{t.footer.languages}</h4>
          <ul className="footer-langs">
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  className={lang === l.code ? 'lang-btn active' : 'lang-btn'}
                  onClick={() => onLangChange(l.code)}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} Properta Finder AI. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
