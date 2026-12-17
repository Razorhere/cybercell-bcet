import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { WaveCanvas } from '../components/WaveCanvas';

export function NotFoundPage() {
  return (
    <section className="page-banner" style={{ minHeight: '65dvh', display: 'grid', alignItems: 'center' }}>
      <WaveCanvas density={10} />
      <div className="container page-banner-inner">
        <span className="eyebrow" style={{ color: 'var(--warm)' }}>
          // ERR_ROUTE_NOT_FOUND · HTTP 404
        </span>
        <h1 className="page-banner-title">Route Not Found</h1>
        <p className="page-banner-subtitle">
          That endpoint isn&apos;t mapped in the CyberCell BCET navigation table. Return to the
          main dashboard or explore our events and team roster.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
          <Link to="/" className="btn btn-accent">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link to="/events" className="btn btn-ghost">
            Explore Events
          </Link>
        </div>
      </div>
    </section>
  );
}
