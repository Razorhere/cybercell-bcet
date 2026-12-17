import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Facebook,
  Github,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { CLUB_INFO, SOCIAL_LINKS } from '../data/club';
import { LEGAL_TOPICS, RESOURCE_TOPICS, type LegalTopic, type ResourceTopic } from '../data/resources';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { CyberDialog } from './CyberDialog';
import { NewsletterDialog } from './NewsletterDialog';

type ActiveModal =
  | { kind: 'resource'; id: ResourceTopic['id'] }
  | { kind: 'legal'; id: LegalTopic['id'] }
  | { kind: 'newsletter' }
  | null;

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]['id'] }) {
  if (id === 'linkedin') return <Linkedin size={14} aria-hidden="true" />;
  if (id === 'github') return <Github size={14} aria-hidden="true" />;
  if (id === 'instagram') return <Instagram size={14} aria-hidden="true" />;
  return <Facebook size={14} aria-hidden="true" />;
}

export function Footer() {
  const [modal, setModal] = useState<ActiveModal>(null);
  const { status: copyStatus, copy } = useCopyToClipboard();

  const closeModal = useCallback(() => setModal(null), []);

  const githubUrl =
    SOCIAL_LINKS.find((item) => item.id === 'github')?.url ?? 'https://github.com/CYBERCELL-BCET';

  const resourceData = modal?.kind === 'resource' ? RESOURCE_TOPICS[modal.id] : null;
  const legalData = modal?.kind === 'legal' ? LEGAL_TOPICS[modal.id] : null;

  const copyLabel =
    copyStatus === 'copied'
      ? 'Copied'
      : copyStatus === 'failed'
        ? 'Copy failed'
        : 'Copy command';

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-link">
              <img
                src={CLUB_INFO.logoPath}
                alt=""
                className="brand-logo"
                width={34}
                height={34}
              />
              <span className="brand-prompt">{CLUB_INFO.name}</span>
            </Link>
            <p className="footer-tagline">{CLUB_INFO.tagline}</p>
            <p className="footer-blurb">{CLUB_INFO.heroDescription}</p>
            <div className="footer-socials" aria-label="Social media channels">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-chip"
                >
                  <SocialIcon id={item.id} />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="footer-col-title">Quick Links</h2>
            <ul className="footer-link-list">
              <li>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/events" className="footer-link">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/team" className="footer-link">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/alumni" className="footer-link">
                  Our Alumni
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Resources</h2>
            <ul className="footer-link-list">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setModal({ kind: 'resource', id: 'documentation' })}
                >
                  Documentation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setModal({ kind: 'resource', id: 'blog' })}
                >
                  Blog &amp; Advisories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setModal({ kind: 'resource', id: 'tools' })}
                >
                  Tools &amp; Labs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setModal({ kind: 'resource', id: 'learning-path' })}
                >
                  Learning Path
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Connect</h2>
            <ul className="footer-link-list">
              <li>
                <Link to="/contact" className="footer-link">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/contact#contactForm" className="footer-link">
                  Join Community
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setModal({ kind: 'newsletter' })}
                >
                  Newsletter
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${CLUB_INFO.email}`}
                  className="footer-link"
                  title={CLUB_INFO.email}
                >
                  Support Inbox
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-cli-bar dot-surface">
          <div>
            <span className="eyebrow">// open source &amp; student built</span>
            <div className="footer-cli-code">$ {CLUB_INFO.repoCommand}</div>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => void copy(CLUB_INFO.repoCommand)}
            >
              {copyStatus === 'copied' ? (
                <Check size={14} aria-hidden="true" />
              ) : copyStatus === 'failed' ? (
                <AlertCircle size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              <span>{copyLabel}</span>
            </button>
            <span className="visually-hidden" aria-live="polite">
              {copyStatus === 'copied'
                ? 'Clone command copied to clipboard.'
                : copyStatus === 'failed'
                  ? 'Failed to copy clone command.'
                  : ''}
            </span>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>GitHub Org</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{CLUB_INFO.copyright}</p>
          <div className="footer-legal-links">
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => setModal({ kind: 'legal', id: 'privacy' })}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => setModal({ kind: 'legal', id: 'terms' })}
            >
              Terms of Service
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => setModal({ kind: 'legal', id: 'conduct' })}
            >
              Code of Conduct
            </button>
          </div>
        </div>
      </div>

      <CyberDialog
        open={Boolean(resourceData)}
        onClose={closeModal}
        title={resourceData?.label ?? ''}
        eyebrow={resourceData?.tag}
      >
        {resourceData ? (
          <>
            <p style={{ color: 'var(--text-2)' }}>{resourceData.summary}</p>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {resourceData.items.map((item) => (
                <div key={item.title} className="cyber-card" style={{ padding: '1rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      alignItems: 'center',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <strong style={{ color: 'var(--text-hi)' }}>{item.title}</strong>
                    {item.meta ? <span className="tag-pill">{item.meta}</span> : null}
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>{item.detail}</p>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="eyebrow"
                      style={{ marginTop: '0.55rem' }}
                      aria-label={`Open ${item.title}`}
                    >
                      <span>Open platform</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </>
        ) : null}
      </CyberDialog>

      <CyberDialog
        open={Boolean(legalData)}
        onClose={closeModal}
        title={legalData?.title ?? ''}
        eyebrow={legalData?.updated}
      >
        {legalData ? (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {legalData.sections.map((sec) => (
              <div key={sec.heading}>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{sec.heading}</h3>
                <p style={{ color: 'var(--text-2)', fontSize: '0.94rem' }}>{sec.body}</p>
              </div>
            ))}
          </div>
        ) : null}
      </CyberDialog>

      <NewsletterDialog
        open={modal?.kind === 'newsletter'}
        onClose={closeModal}
        title="Subscribe to Event Dispatches"
      />
    </footer>
  );
}
