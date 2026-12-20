import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  APP_IMAGES,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_RAW,
  WHATSAPP_BASE_URL,
} from '../data/assets';
import type { Lang, LocaleBundle, RouteId } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { OfflineIndicator } from './OfflineIndicator';

interface LayoutProps {
  t: LocaleBundle;
  lang: Lang;
  route: RouteId;
  onNavigate: (route: RouteId) => void;
  onToggleLang: () => void;
  children: ReactNode;
}

export function Layout({
  t,
  route,
  onNavigate,
  onToggleLang,
  children,
}: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onDocClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onDocClick);
    };
  }, []);

  const handleNav = (next: RouteId) => {
    setMenuOpen(false);
    onNavigate(next);
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        {t.skip}
      </a>

      <div className="top">{t.topBar}</div>

      <header className="header" ref={headerRef}>
        <div className="nav">
          <button
            type="button"
            className="brand"
            onClick={() => handleNav('home')}
          >
            <img alt={t.brand} src={APP_IMAGES.mandala} />
            <span>{t.brand}</span>
          </button>

          <button
            type="button"
            className="cta"
            onClick={() => handleNav('contact')}
          >
            {t.cta}
          </button>

          <button
            type="button"
            aria-controls="site-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.close : t.menu}
            className="menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true" className="menu-icon">
              <i />
              <i />
              <i />
            </span>
            <span>{t.menu}</span>
          </button>

          <nav
            id="site-navigation"
            aria-label={t.footer.navTitle}
            className={`links${menuOpen ? ' open' : ''}`}
          >
            {t.nav.map((item) => (
              <button
                key={item.route}
                type="button"
                className="nav-link"
                aria-current={route === item.route ? 'page' : undefined}
                onClick={() => handleNav(item.route)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="nav-link"
              aria-current={route === 'contact' ? 'page' : undefined}
              onClick={() => handleNav('contact')}
            >
              {t.contact.crumb}
            </button>
            <PWAInstallButton t={t} variant="menu" />
            <button
              type="button"
              className="lang-btn"
              onClick={() => {
                onToggleLang();
                setMenuOpen(false);
              }}
            >
              {t.langSwitch}
            </button>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {children}
      </main>

      <button
        type="button"
        className={`back-to-top${showBackTop ? ' visible' : ''}`}
        aria-label={t.backToTop}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        &#9650;
      </button>

      <footer className="footer">
        <div className="foot">
          <div>
            <div className="brand">
              <img alt={t.brand} src={APP_IMAGES.mandala} />
              <span>{t.brand}</span>
            </div>
            <p>{t.footer.desc}</p>
            <a href={`tel:${CONTACT_PHONE_RAW}`} dir="ltr">
              {CONTACT_PHONE_DISPLAY}
            </a>
            <PWAInstallButton t={t} variant="footer" />
          </div>

          <div>
            <h3>{t.footer.navTitle}</h3>
            {t.nav.slice(0, 4).map((item) => (
              <button
                key={item.route}
                type="button"
                className="foot-link"
                onClick={() => handleNav(item.route)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="foot-link"
              onClick={() => handleNav('contact')}
            >
              {t.contact.crumb}
            </button>
          </div>

          <div>
            <h3>{t.footer.topicsTitle}</h3>
            {t.cards.map((card) => (
              <button
                key={card.route}
                type="button"
                className="foot-link"
                onClick={() => handleNav(card.route)}
              >
                {card.group}
              </button>
            ))}
          </div>
        </div>

        <p className="note">
          © {new Date().getFullYear()} {t.brand} ·{' '}
          <button
            type="button"
            className="note-link"
            onClick={() => handleNav('privacy')}
          >
            {t.footer.privacy}
          </button>{' '}
          ·{' '}
          <button
            type="button"
            className="note-link"
            onClick={() => handleNav('accessibility')}
          >
            {t.footer.accessibility}
          </button>
        </p>
      </footer>

      <a
        className="whats"
        href={`${WHATSAPP_BASE_URL}${t.waQuery}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        WhatsApp ↗
      </a>

      <OfflineIndicator t={t} />
    </div>
  );
}
