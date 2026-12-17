import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { CLUB_INFO, NAV_LINKS } from '../data/club';
import { useTheme } from '../hooks/useTheme';

function isRouteActive(pathname: string, target: string): boolean {
  if (target === '/') return pathname === '/';
  return pathname === target || pathname.startsWith(`${target}/`);
}

export function Navbar() {
  const { scheme, toggleScheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <Link to="/" className="brand-link" aria-label="CyberCell BCET Home">
          <img
            src={CLUB_INFO.logoPath}
            alt="CyberCell BCET crest"
            className="brand-logo"
            width={34}
            height={34}
          />
          <span className="brand-prompt">
            {CLUB_INFO.promptName}
            <span className="brand-cursor" aria-hidden="true" />
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <ul className="nav-links">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className="nav-link"
                  aria-current={isRouteActive(location.pathname, item.to) ? 'page' : undefined}
                >
                  <span className="nav-code">{item.code}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-pill-btn desktop-only"
            onClick={toggleScheme}
            aria-label={scheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {scheme === 'dark' ? (
              <>
                <Sun size={14} aria-hidden="true" />
                <span>light</span>
              </>
            ) : (
              <>
                <Moon size={14} aria-hidden="true" />
                <span>dark</span>
              </>
            )}
          </button>

          <Link to="/contact#contactForm" className="nav-cta desktop-only">
            JOIN US
          </Link>

          <button
            ref={menuToggleRef}
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            <span>{menuOpen ? '[close]' : '[menu]'}</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile Primary">
          <ul className="mobile-drawer-list">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="mobile-drawer-link"
                  aria-current={isRouteActive(location.pathname, item.to) ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  <span className="nav-code">{item.code}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-drawer-actions">
            <button
              type="button"
              className="icon-pill-btn"
              onClick={toggleScheme}
              aria-label={scheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {scheme === 'dark' ? (
                <>
                  <Sun size={14} aria-hidden="true" />
                  <span>Switch to light</span>
                </>
              ) : (
                <>
                  <Moon size={14} aria-hidden="true" />
                  <span>Switch to dark</span>
                </>
              )}
            </button>
            <Link to="/contact#contactForm" className="btn btn-accent btn-sm">
              JOIN US
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
