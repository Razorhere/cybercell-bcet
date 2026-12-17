import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BootPreloader } from './components/BootPreloader';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const EventsPage = lazy(() =>
  import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })),
);
const TeamPage = lazy(() =>
  import('./pages/TeamPage').then((m) => ({ default: m.TeamPage })),
);
const AlumniPage = lazy(() =>
  import('./pages/AlumniPage').then((m) => ({ default: m.AlumniPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteFallback() {
  return (
    <section className="page-banner" aria-busy="true">
      <div className="container page-banner-inner">
        <span className="eyebrow">// loading module...</span>
      </div>
    </section>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    const targetId = hash.slice(1);
    if (!targetId) return undefined;

    const behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

    let observer: MutationObserver | null = null;
    let fallbackTimer = 0;

    const tryScroll = (): boolean => {
      const el = document.getElementById(targetId);
      if (!el) return false;
      el.scrollIntoView({ behavior, block: 'start' });
      return true;
    };

    const initialTimer = window.setTimeout(() => {
      if (tryScroll()) return;

      const root = document.getElementById('main-content') ?? document.body;
      observer = new MutationObserver(() => {
        if (tryScroll()) {
          observer?.disconnect();
          observer = null;
          window.clearTimeout(fallbackTimer);
        }
      });
      observer.observe(root, { childList: true, subtree: true });
      fallbackTimer = window.setTimeout(() => {
        observer?.disconnect();
        observer = null;
      }, 3000);
    }, 60);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearTimeout(fallbackTimer);
      observer?.disconnect();
    };
  }, [pathname, hash]);

  return null;
}

function DocumentTitleManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'CyberCell BCET — Official Website',
      '/about': 'About Us — CyberCell BCET',
      '/events': 'Events — CyberCell BCET',
      '/team': 'Our Team — CyberCell BCET',
      '/alumni': 'Our Alumni — CyberCell BCET',
      '/contact': 'Contact Us — CyberCell BCET',
    };
    document.title = titles[pathname] ?? '404 — CyberCell BCET';
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <DocumentTitleManager />
      <BootPreloader />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/alumni" element={<AlumniPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
