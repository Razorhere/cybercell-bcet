import { useState } from 'react';
import { AlertCircle, Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { CLUB_INFO, SOCIAL_LINKS } from '../data/club';
import { CONTACT_FAQS, REGULAR_HOURS, WORKSHOP_HOURS } from '../data/contact';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { WaveCanvas } from '../components/WaveCanvas';
import { ContactForm } from '../components/ContactForm';

export function ContactPage() {
  const { status: copyStatus, copy } = useCopyToClipboard();
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());

  const allExpanded = CONTACT_FAQS.length > 0 && openIds.size === CONTACT_FAQS.length;

  const toggleAllFaqs = () => {
    setOpenIds(allExpanded ? new Set() : new Set(CONTACT_FAQS.map((faq) => faq.id)));
  };

  const handleFaqToggle = (id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      if (prev.has(id) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const copyLabel =
    copyStatus === 'copied'
      ? 'Copied'
      : copyStatus === 'failed'
        ? 'Copy failed'
        : 'Copy';

  return (
    <>
      <section className="page-banner">
        <WaveCanvas density={13} />
        <div className="container page-banner-inner">
          <span className="eyebrow">// 05 · channels, lab hours &amp; intake</span>
          <h1 className="page-banner-title">Get In Touch</h1>
          <p className="page-banner-subtitle">
            Ready to join our cybersecurity community? We&apos;d love to hear from you!
          </p>
        </div>
      </section>

      {/* CONTACT CHANNELS BENTO */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-index">01</span>
            <h2 className="section-title">Ways to Reach Us</h2>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
            <article className="cyber-card channel-card">
              <span className="eyebrow">
                <MapPin size={14} aria-hidden="true" />
                Visit Us
              </span>
              <strong style={{ color: 'var(--text-hi)' }}>{CLUB_INFO.addressLine1}</strong>
              <p className="pillar-desc">{CLUB_INFO.addressLine2}</p>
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
            </article>

            <article className="cyber-card channel-card">
              <span className="eyebrow">
                <Mail size={14} aria-hidden="true" />
                Email Us
              </span>
              <strong className="mono" style={{ color: 'var(--text-hi)', wordBreak: 'break-all' }}>
                {CLUB_INFO.email}
              </strong>
              <p className="pillar-desc">Direct student coordinator &amp; club inbox.</p>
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
            </article>

            <article className="cyber-card channel-card">
              <span className="eyebrow">
                <Phone size={14} aria-hidden="true" />
                Call Us
              </span>
              <strong className="mono" style={{ color: 'var(--text-hi)' }}>
                {CLUB_INFO.phone}
              </strong>
              <p className="pillar-desc">Available during regular campus hours.</p>
              <div className="channel-actions">
                <a href={CLUB_INFO.phoneHref} className="btn btn-ghost btn-sm">
                  Call Now
                </a>
              </div>
            </article>

            <article className="cyber-card channel-card">
              <span className="eyebrow">
                <span className="status-pill is-ok">
                  <span className="status-dot is-pulsing" aria-hidden="true" />
                  <span>Follow Us</span>
                </span>
              </span>
              <p className="pillar-desc">Community updates, reels, repositories &amp; recaps.</p>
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
            </article>
          </div>

          <div className="contact-layout">
            <div className="cyber-card">
              <span className="eyebrow">// membership &amp; contact form</span>
              <h2 style={{ fontSize: '1.5rem', marginTop: '0.35rem', marginBottom: '1rem' }}>
                Send Us a Message
              </h2>
              <ContactForm variant="full" />
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <article className="cyber-card">
                <span className="eyebrow">
                  <Clock size={14} aria-hidden="true" />
                  Office Hours
                </span>
                <h2 style={{ fontSize: '1.35rem', marginTop: '0.35rem', marginBottom: '0.35rem' }}>
                  When You Can Find Us at the CyberCell Lab
                </h2>
                <p className="pillar-desc" style={{ marginBottom: '1.15rem' }}>
                  Drop by for mentorship, CTF lab troubleshooting, or onboarding inquiries.
                </p>

                <div style={{ display: 'grid', gap: '1.15rem' }}>
                  <div>
                    <h3
                      className="mono"
                      style={{ fontSize: '0.82rem', color: 'var(--cool)', marginBottom: '0.6rem' }}
                    >
                      REGULAR HOURS
                    </h3>
                    <div className="hairline-stats" style={{ gridTemplateColumns: '1fr' }}>
                      {REGULAR_HOURS.map((slot) => (
                        <div
                          key={slot.label}
                          className="hairline-stat"
                          style={{
                            borderRight: 0,
                            borderBottom: '1px solid var(--line)',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0.8rem 1rem',
                          }}
                        >
                          <span>{slot.label}</span>
                          <span className="mono" style={{ color: 'var(--text-hi)', fontSize: '0.86rem' }}>
                            {slot.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3
                      className="mono"
                      style={{ fontSize: '0.82rem', color: 'var(--cool)', marginBottom: '0.6rem' }}
                    >
                      WORKSHOP HOURS
                    </h3>
                    <div className="hairline-stats" style={{ gridTemplateColumns: '1fr' }}>
                      {WORKSHOP_HOURS.map((slot) => (
                        <div
                          key={slot.label}
                          className="hairline-stat"
                          style={{
                            borderRight: 0,
                            borderBottom: '1px solid var(--line)',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0.8rem 1rem',
                          }}
                        >
                          <span>{slot.label}</span>
                          <span className="mono" style={{ color: 'var(--text-hi)', fontSize: '0.86rem' }}>
                            {slot.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        className="section"
        style={{ borderTop: '1px solid var(--line)', background: 'var(--surface-2)' }}
        aria-labelledby="faq-heading"
      >
        <div className="container">
          <div className="section-header">
            <span className="section-index">02</span>
            <h2 id="faq-heading" className="section-title">
              Frequently Asked Questions
            </h2>
            <span className="section-rule" aria-hidden="true" />
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-expanded={allExpanded}
              onClick={toggleAllFaqs}
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
          <p className="section-subtitle">Quick answers to common questions</p>

          <div className="accordion-list">
            {CONTACT_FAQS.map((faq) => (
              <details
                key={faq.id}
                className="cyber-details"
                open={openIds.has(faq.id)}
                onToggle={(e) => handleFaqToggle(faq.id, e.currentTarget.open)}
              >
                <summary className="cyber-summary">{faq.question}</summary>
                <div className="cyber-details-body">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
