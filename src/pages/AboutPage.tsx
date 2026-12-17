import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Handshake, Rocket, Target } from 'lucide-react';
import {
  ABOUT_COPY,
  CORE_VALUES,
  LEADERSHIP_PHILOSOPHY,
  MILESTONES,
  type CoreValue,
} from '../data/about';
import { WaveCanvas } from '../components/WaveCanvas';

function ValueIcon({ icon }: { icon: CoreValue['icon'] }) {
  if (icon === 'target') return <Target size={18} aria-hidden="true" />;
  if (icon === 'rocket') return <Rocket size={18} aria-hidden="true" />;
  if (icon === 'handshake') return <Handshake size={18} aria-hidden="true" />;
  return <Globe size={18} aria-hidden="true" />;
}

export function AboutPage() {
  const [eraFilter, setEraFilter] = useState<'all' | 'early' | 'recent'>('all');

  const filteredMilestones = MILESTONES.filter((m) => {
    if (eraFilter === 'early') {
      return (
        m.date.startsWith('2021') || m.date.startsWith('2022') || m.date.startsWith('2024')
      );
    }
    if (eraFilter === 'recent') {
      return (
        m.date.startsWith('2025') || m.date.startsWith('2026') || m.date.startsWith('2027')
      );
    }
    return true;
  });

  return (
    <>
      <section className="page-banner">
        <WaveCanvas density={11} />
        <div className="container page-banner-inner">
          <span className="eyebrow">// 01 · cybercell_bcet history</span>
          <h1 className="page-banner-title">{ABOUT_COPY.heroTitle}</h1>
          <p className="page-banner-subtitle">{ABOUT_COPY.heroSubtitle}</p>

          <div className="hairline-stats" style={{ marginTop: '2rem', maxWidth: '640px' }}>
            <div className="hairline-stat">
              <span className="hairline-stat-val">2021</span>
              <span className="hairline-stat-label">Founded</span>
            </div>
            <div className="hairline-stat">
              <span className="hairline-stat-val">50+</span>
              <span className="hairline-stat-label">Members</span>
            </div>
            <div className="hairline-stat">
              <span className="hairline-stat-val">70+</span>
              <span className="hairline-stat-label">Events</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-index">01</span>
            <h2 className="section-title">How It All Began</h2>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="contact-layout">
            <div style={{ display: 'grid', gap: '1rem' }}>
              {ABOUT_COPY.storyParagraphs.map((para) => (
                <p key={para} style={{ color: 'var(--text-2)', fontSize: '1.02rem' }}>
                  {para}
                </p>
              ))}
            </div>

            <div>
              <div className="filter-bar" style={{ marginBottom: '1.15rem' }}>
                <span className="eyebrow">// milestone log ({filteredMilestones.length})</span>
                <div className="filter-tabs" role="group" aria-label="Filter milestones by era">
                  <button
                    type="button"
                    className="filter-tab"
                    aria-pressed={eraFilter === 'all'}
                    onClick={() => setEraFilter('all')}
                  >
                    All (14)
                  </button>
                  <button
                    type="button"
                    className="filter-tab"
                    aria-pressed={eraFilter === 'early'}
                    onClick={() => setEraFilter('early')}
                  >
                    2021–2024
                  </button>
                  <button
                    type="button"
                    className="filter-tab"
                    aria-pressed={eraFilter === 'recent'}
                    onClick={() => setEraFilter('recent')}
                  >
                    2025–2027
                  </button>
                </div>
              </div>

              <div className="timeline-track">
                {filteredMilestones.map((m) => (
                  <article
                    key={m.id}
                    className={`timeline-item ${m.upcoming ? 'is-upcoming' : ''}`}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        flexWrap: 'wrap',
                        marginBottom: '0.35rem',
                      }}
                    >
                      <span className="eyebrow">{m.date}</span>
                      {m.upcoming ? <span className="status-pill is-live">Upcoming</span> : null}
                    </div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: '0.3rem' }}>{m.title}</h3>
                    <p className="pillar-desc">{m.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ borderTop: '1px solid var(--line)', background: 'var(--surface-2)' }}
      >
        <div className="container">
          <div className="section-header">
            <span className="section-index">02</span>
            <h2 className="section-title">Mission &amp; Vision</h2>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="grid-2">
            <article className="cyber-card">
              <span className="eyebrow">// our mission</span>
              <h3 style={{ fontSize: '1.35rem', marginTop: '0.5rem', marginBottom: '0.65rem' }}>
                Our Mission
              </h3>
              <p className="pillar-desc" style={{ marginBottom: '1rem' }}>
                {ABOUT_COPY.mission}
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.2rem',
                  display: 'grid',
                  gap: '0.45rem',
                  color: 'var(--text-2)',
                }}
              >
                {ABOUT_COPY.missionPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>

            <article className="cyber-card">
              <span className="eyebrow">// our vision</span>
              <h3 style={{ fontSize: '1.35rem', marginTop: '0.5rem', marginBottom: '0.65rem' }}>
                Our Vision
              </h3>
              <p className="pillar-desc" style={{ marginBottom: '1rem' }}>
                {ABOUT_COPY.vision}
              </p>
              <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>
                {ABOUT_COPY.visionGoalsTitle}
              </div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.2rem',
                  display: 'grid',
                  gap: '0.45rem',
                  color: 'var(--text-2)',
                }}
              >
                {ABOUT_COPY.visionGoals.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-index">03</span>
            <h2 className="section-title">Our Core Values</h2>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="grid-4">
            {CORE_VALUES.map((val) => (
              <article key={val.title} className="cyber-card">
                <div className="pillar-head">
                  <div className="icon-well">
                    <ValueIcon icon={val.icon} />
                  </div>
                  <span className="tag-pill">{val.index}</span>
                </div>
                <h3 className="pillar-title">{val.title}</h3>
                <p className="pillar-desc">{val.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ borderTop: '1px solid var(--line)', background: 'var(--surface-2)' }}
      >
        <div className="container">
          <div className="section-header">
            <span className="section-index">04</span>
            <h2 className="section-title">Our Leadership Philosophy</h2>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
            {LEADERSHIP_PHILOSOPHY.map((item) => (
              <article key={item.title} className="cyber-card">
                <h3 className="pillar-title">{item.title}</h3>
                <p className="pillar-desc">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="hairline-stats" style={{ marginBottom: '2rem' }}>
            {ABOUT_COPY.leadershipStats.map((stat) => (
              <div key={stat.label} className="hairline-stat">
                <span className="hairline-stat-val">{stat.value}</span>
                <span className="hairline-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="cta-strip dot-surface">
            <div>
              <span className="eyebrow">Your journey starts here</span>
              <h3 style={{ fontSize: '1.5rem', marginTop: '0.35rem' }}>Join Our Journey</h3>
              <div className="tag-list" style={{ marginTop: '0.75rem' }}>
                {ABOUT_COPY.journeyHighlights.map((item) => (
                  <span key={item} className="tag-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <Link to="/contact#contactForm" className="btn btn-accent">
              <span>Get in Touch</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
