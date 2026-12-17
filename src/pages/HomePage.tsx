import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  Copy,
  Handshake,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Shield,
  Target,
  Trophy,
} from 'lucide-react';
import { CLUB_INFO, HERO_STATS, HOME_FEATURES, SOCIAL_LINKS, type PillarFeature } from '../data/club';
import { EVENTS, type ClubEvent } from '../data/events';
import { BATCH_2027_MENTORS, FACULTIES, FOUNDERS } from '../data/team';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { WaveCanvas } from '../components/WaveCanvas';
import { InteractiveTerminal } from '../components/InteractiveTerminal';
import { EventCard } from '../components/EventCard';
import { EventDialog } from '../components/EventDialog';
import { ContactForm } from '../components/ContactForm';
import { NewsletterDialog } from '../components/NewsletterDialog';
import { MemberTile } from '../components/MemberTile';

function FeatureIcon({ icon }: { icon: PillarFeature['icon'] }) {
  if (icon === 'shield') return <Shield size={19} aria-hidden="true" />;
  if (icon === 'target') return <Target size={19} aria-hidden="true" />;
  if (icon === 'trophy') return <Trophy size={19} aria-hidden="true" />;
  if (icon === 'handshake') return <Handshake size={19} aria-hidden="true" />;
  if (icon === 'book') return <BookOpen size={19} aria-hidden="true" />;
  return <Rocket size={19} aria-hidden="true" />;
}

export function HomePage() {
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const { status: copyStatus, copy } = useCopyToClipboard();

  const closeEventDialog = useCallback(() => setSelectedEvent(null), []);
  const closeNewsletterDialog = useCallback(() => setNewsletterOpen(false), []);

  const [clubPrimary, ...clubRest] = CLUB_INFO.name.trim().split(/\s+/);
  const clubAccent = clubRest.join(' ');
  const upcomingEventTitle =
    EVENTS.find((ev) => ev.status === 'upcoming')?.title ?? 'CYBERVERSE';

  const copyLabel =
    copyStatus === 'copied'
      ? 'Copied'
      : copyStatus === 'failed'
        ? 'Copy failed'
        : 'Copy Email';

  return (
    <>
      {/* HERO */}
      <section className="hero-section">
        <WaveCanvas density={15} />
        <div className="container">
          <div className="hero-layout">
            <div className="glass-bevel hero-glass-panel">
              <div className="eyebrow">
                <span className="status-pill is-ok">
                  <span className="status-dot is-pulsing" aria-hidden="true" />
                  <span>active</span>
                </span>
                <span>{CLUB_INFO.heroEyebrow}</span>
              </div>

              <div className="hero-title-wrap">
                <h1 className="hero-title">
                  {clubPrimary}
                  {clubAccent ? (
                    <>
                      {' '}
                      <span className="hero-title-accent">{clubAccent}</span>
                    </>
                  ) : null}
                </h1>
              </div>

              <p className="hero-lead">{CLUB_INFO.heroDescription}</p>

              <div className="hairline-stats hero-stats-grid" aria-label="CyberCell BCET at a glance">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="hairline-stat">
                    <span className="hairline-stat-val">{stat.value}</span>
                    <span className="hairline-stat-label">{stat.label}</span>
                    <span className="hairline-stat-detail">{stat.detail}</span>
                  </div>
                ))}
              </div>

              <div className="hero-cta-row">
                <a href="#about" className="btn btn-primary">
                  <span>Explore More</span>
                  <ArrowDown size={15} aria-hidden="true" />
                </a>
                <a href="#contact" className="btn btn-ghost">
                  <span>Join Us</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <InteractiveTerminal />
          </div>

          <div className="hero-scroll-hint">
            <span>// {CLUB_INFO.tagline}</span>
            <a href="#about" className="eyebrow">
              <span>scroll to inspect modules</span>
              <ArrowDown size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 01: ABOUT */}
      <section id="about" className="section" aria-labelledby="home-about-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-index">01</span>
            <h2 id="home-about-heading" className="section-title">
              About CyberCell BCET
            </h2>
            <span className="section-rule" aria-hidden="true" />
          </div>
          <p className="section-subtitle">{CLUB_INFO.tagline}</p>

          <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
            <article className="cyber-card">
              <span className="eyebrow">// our mission</span>
              <h3 style={{ fontSize: '1.25rem', marginTop: '0.5rem', marginBottom: '0.65rem' }}>
                Our Mission
              </h3>
              <p className="pillar-desc">{CLUB_INFO.homeMission}</p>
            </article>

            <article className="cyber-card">
              <span className="eyebrow">// our vision</span>
              <h3 style={{ fontSize: '1.25rem', marginTop: '0.5rem', marginBottom: '0.65rem' }}>
                Our Vision
              </h3>
              <p className="pillar-desc">{CLUB_INFO.homeVision}</p>
            </article>
          </div>

          <div className="grid-3">
            {HOME_FEATURES.map((feat) => (
              <article key={feat.id} className="cyber-card">
                <div className="pillar-head">
                  <div className="icon-well">
                    <FeatureIcon icon={feat.icon} />
                  </div>
                  <span className="tag-pill">
                    {feat.index} · {feat.tag}
                  </span>
                </div>
                <h3 className="pillar-title">{feat.title}</h3>
                <p className="pillar-desc">{feat.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02: EVENTS & ACTIVITIES */}
      <section
        id="events"
        className="section"
        style={{ borderTop: '1px solid var(--line)', background: 'var(--surface-2)' }}
        aria-labelledby="home-events-heading"
      >
        <div className="container">
          <div className="section-header">
            <span className="section-index">02</span>
            <h2 id="home-events-heading" className="section-title">
              Events &amp; Activities
            </h2>
            <span className="section-rule" aria-hidden="true" />
            <Link to="/events" className="btn btn-ghost btn-sm">
              <span>All Events</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <p className="section-subtitle">
            Engaging workshops, competitions, and learning opportunities throughout the year
          </p>

          <div className="grid-3">
            {EVENTS.map((ev) => (
              <EventCard key={ev.id} event={ev} onInspect={setSelectedEvent} />
            ))}
          </div>

          <div className="newsletter-banner dot-surface">
            <div>
              <span className="eyebrow">// event dispatch</span>
              <h3 style={{ fontSize: '1.2rem', marginTop: '0.35rem' }}>
                Want to stay updated with all our events?
              </h3>
              <p className="pillar-desc">
                Get alerts on {upcomingEventTitle} announcements, bootcamps, and club recruitment.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-accent"
              onClick={() => setNewsletterOpen(true)}
            >
              <Bell size={15} aria-hidden="true" />
              <span>Subscribe to Newsletter</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 03: MINDS BEHIND THE CLUB */}
      <section id="team" className="section" aria-labelledby="home-team-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-index">03</span>
            <h2 id="home-team-heading" className="section-title">
              Minds Behind the Club
            </h2>
            <span className="section-rule" aria-hidden="true" />
            <Link to="/team" className="btn btn-ghost btn-sm">
              <span>Full Roster</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <p className="section-subtitle">
            Founders, faculty advisors, and the Batch 2027 mentors stewarding CyberCell BCET.
          </p>

          <div style={{ display: 'grid', gap: '2rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
                // founder &amp; co-founder
              </span>
              <div className="grid-2">
                {FOUNDERS.map((m) => (
                  <MemberTile key={m.name} member={m} showRole />
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
                // faculty advisors
              </span>
              <div className="grid-3">
                {FACULTIES.map((m) => (
                  <MemberTile key={m.name} member={m} showRole />
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
                // batch 2027 ({BATCH_2027_MENTORS.length} members)
              </span>
              <div className="roster-grid">
                {BATCH_2027_MENTORS.map((m) => (
                  <MemberTile key={m.name} member={m} />
                ))}
              </div>
            </div>
          </div>

          <div className="cta-strip dot-surface" style={{ marginTop: '2.25rem' }}>
            <div>
              <span className="eyebrow">Join the Next Generation</span>
              <h3 style={{ fontSize: '1.45rem', marginTop: '0.35rem' }}>Want to Join Our Team?</h3>
              <p className="pillar-desc" style={{ marginTop: '0.35rem' }}>
                We&apos;re always looking for passionate individuals to join our mission · Learn ·
                Innovate · Defend
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/team" className="btn btn-ghost">
                Meet All Members
              </Link>
              <Link to="/contact#contactForm" className="btn btn-accent">
                Apply / Connect
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: GET IN TOUCH */}
      <section
        id="contact"
        className="section"
        style={{ borderTop: '1px solid var(--line)', background: 'var(--surface-2)' }}
        aria-labelledby="home-contact-heading"
      >
        <div className="container">
          <div className="section-header">
            <span className="section-index">04</span>
            <h2 id="home-contact-heading" className="section-title">
              Get In Touch
            </h2>
            <span className="section-rule" aria-hidden="true" />
          </div>
          <p className="section-subtitle">
            Ready to join our cybersecurity community? Let&apos;s connect!
          </p>

          <div className="contact-layout">
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div className="cyber-card channel-card">
                <span className="eyebrow">
                  <MapPin size={14} aria-hidden="true" />
                  Visit Us
                </span>
                <strong>{CLUB_INFO.college}</strong>
                <p className="pillar-desc">{CLUB_INFO.shortAddress}</p>
                <div className="channel-actions">
                  <a
                    href={CLUB_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="cyber-card channel-card">
                <span className="eyebrow">
                  <Mail size={14} aria-hidden="true" />
                  Email Us
                </span>
                <strong className="mono">{CLUB_INFO.email}</strong>
                <div className="channel-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => void copy(CLUB_INFO.email)}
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
                      ? 'Email address copied to clipboard.'
                      : copyStatus === 'failed'
                        ? 'Failed to copy email address.'
                        : ''}
                  </span>
                  <a href={`mailto:${CLUB_INFO.email}`} className="btn btn-primary btn-sm">
                    Send Email
                  </a>
                </div>
              </div>

              <div className="cyber-card channel-card">
                <span className="eyebrow">
                  <Phone size={14} aria-hidden="true" />
                  Call Us
                </span>
                <strong className="mono">{CLUB_INFO.phone}</strong>
                <div className="channel-actions">
                  <a href={CLUB_INFO.phoneHref} className="btn btn-ghost btn-sm">
                    Call Now
                  </a>
                </div>
              </div>

              <div className="cyber-card channel-card">
                <span className="eyebrow">// follow us</span>
                <div className="footer-socials">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-chip"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="cyber-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                  marginBottom: '1rem',
                }}
              >
                <div>
                  <span className="eyebrow">// quick dispatch</span>
                  <h3 style={{ fontSize: '1.35rem', marginTop: '0.25rem' }}>Send a Message</h3>
                </div>
                <Link to="/contact#contactForm" className="eyebrow">
                  <span>Full Membership Form</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
              <ContactForm variant="quick" />
            </div>
          </div>
        </div>
      </section>

      <EventDialog event={selectedEvent} onClose={closeEventDialog} />

      <NewsletterDialog open={newsletterOpen} onClose={closeNewsletterDialog} />
    </>
  );
}
