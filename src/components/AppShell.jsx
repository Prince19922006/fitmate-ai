import React, { useEffect, useState } from 'react';
import { COPY } from '../i18n/en';
import { useApp } from '../context/AppContext';
import FitMateMascot from './FitMateMascot';

function TabIcon({ name }) {
  if (name === 'home') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
      </svg>
    );
  }
  if (name === 'plan') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M8 9h8M8 13h8M8 17h5" />
      </svg>
    );
  }
  if (name === 'plus') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    );
  }
  if (name === 'coach') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.8-.3-4-.9L3 21l1.4-5.1A8.5 8.5 0 1 1 21 12Z" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.6-3.8 5-5.5 8-5.5s6.4 1.7 8 5.5" />
    </svg>
  );
}

export default function AppShell({ path, navigate, isAppScreen, pageTitle, children }) {
  const { state, isOffline, toast } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isLandingHero = path === '/';
  const showBottomNav = Boolean(isAppScreen && state.user && state.onboarding.completed);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('hero-bleed-page', isLandingHero);
    document.body.classList.toggle('has-bottom-nav', showBottomNav);
    document.body.classList.toggle('reduced-motion', Boolean(state.settings.reducedMotion));
  }, [isLandingHero, showBottomNav, state.settings.reducedMotion]);

  const go = (e, target) => {
    if (e) e.preventDefault();
    setMenuOpen(false);
    navigate(target);
  };

  return (
    <>
      <header
        className={`site-header${isLandingHero && !scrolled ? ' over-hero' : ''}`}
        role="banner"
      >
        <div
          className={isAppScreen ? 'app-column header-inner' : 'public-container header-inner'}
          style={{ paddingTop: 0, paddingBottom: 0 }}
        >
          <a
            href={state.user && state.onboarding.completed ? '#/today' : '#/'}
            className="brand-link"
            onClick={(e) => go(e, state.user && state.onboarding.completed ? '/today' : '/')}
          >
            <FitMateMascot expression="happy" size={34} animate={false} decorative />
            <span>FitMate AI</span>
          </a>

          {!isAppScreen ? (
            <>
              <nav className="header-nav" aria-label="Public navigation">
                {COPY.nav.public.map((item) => (
                  <a
                    key={item.path}
                    href={`#${item.path}`}
                    className={path === item.path ? 'active' : ''}
                    onClick={(e) => go(e, item.path)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="row-wrap">
                <a
                  href={state.user ? '#/today' : '#/auth'}
                  className="btn btn--primary btn--sm"
                  onClick={(e) => go(e, state.user ? '/today' : '/auth')}
                >
                  {state.user ? 'Open app' : 'Sign in'}
                </a>
                <button
                  type="button"
                  className="btn btn--outline btn--sm mobile-menu-btn"
                  aria-label="Toggle menu"
                  onClick={() => setMenuOpen((o) => !o)}
                >
                  {menuOpen ? '✕' : '☰'}
                </button>
              </div>
            </>
          ) : (
            <div className="row-wrap">
              {pageTitle && (
                <span className="p3" style={{ fontWeight: 700, color: 'var(--color-text)' }}>
                  {pageTitle}
                </span>
              )}
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => navigate('/support')}
              >
                Help
              </button>
            </div>
          )}
        </div>
      </header>

      {!isAppScreen && menuOpen && (
        <nav className="mobile-menu-drawer" aria-label="Mobile menu">
          {COPY.nav.public.map((item) => (
            <a
              key={item.path}
              href={`#${item.path}`}
              style={{ padding: '10px 6px', fontWeight: 600, color: 'var(--color-text)' }}
              onClick={(e) => go(e, item.path)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {isOffline && (
        <div className="offline-bar" role="status">
          You are offline. Showing your cached Today and Meal Plan views.
        </div>
      )}

      <main>{children}</main>

      {!isAppScreen && (
        <footer className="site-footer" role="contentinfo">
          <div className="public-container">
            <div className="row-between">
              <div className="row-wrap">
                <FitMateMascot expression="happy" size={32} animate={false} decorative />
                <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>
                  FitMate AI
                </strong>
              </div>
              <span className="p3">{COPY.brand.tagline}</span>
            </div>
            <div className="footer-links">
              {COPY.nav.footer.map((item) => (
                <a key={item.path} href={`#${item.path}`} onClick={(e) => go(e, item.path)}>
                  {item.label}
                </a>
              ))}
            </div>
            <p className="p3">{COPY.disclaimers.wellness}</p>
          </div>
        </footer>
      )}

      {showBottomNav && (
        <nav className="bottom-nav" aria-label="App navigation">
          <div className="bottom-nav-inner">
            {COPY.nav.bottomTabs.map((tab) => {
              const active =
                path === tab.path ||
                (tab.path === '/log' && path.startsWith('/log')) ||
                (tab.path === '/me' &&
                  ['/me', '/settings', '/billing', '/progress', '/achievements', '/reports', '/support', '/admin'].includes(path));
              return (
                <button
                  key={tab.path}
                  type="button"
                  className={`tab-btn${tab.highlight ? ' tab-btn--plus' : ''}${active ? ' active' : ''}`}
                  onClick={() => navigate(tab.path)}
                  aria-current={active ? 'page' : undefined}
                >
                  <TabIcon name={tab.icon} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
