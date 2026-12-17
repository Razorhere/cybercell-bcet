import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import {
  BATCH_2027_MENTORS,
  COORDINATORS,
  FACULTIES,
  FOUNDERS,
  LEADERSHIP_TEAM,
  ORGANIZERS,
  SOCIAL_MEDIA_HANDLERS,
  type MemberEntry,
} from '../data/team';
import { WaveCanvas } from '../components/WaveCanvas';
import { MemberPortrait } from '../components/MemberPortrait';

type CoreTab = 'all' | 'mentors' | 'organizers' | 'coordinators';

export function TeamPage() {
  const [tab, setTab] = useState<CoreTab>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filterList = (list: MemberEntry[]) => {
    if (!normalizedQuery) return list;
    return list.filter(
      (m) =>
        m.name.toLowerCase().includes(normalizedQuery) ||
        m.department.toLowerCase().includes(normalizedQuery) ||
        (m.role?.toLowerCase().includes(normalizedQuery) ?? false),
    );
  };

  const mentors = useMemo(() => filterList(BATCH_2027_MENTORS), [normalizedQuery]);
  const organizers = useMemo(() => filterList(ORGANIZERS), [normalizedQuery]);
  const coordinators = useMemo(() => filterList(COORDINATORS), [normalizedQuery]);

  const totalCore =
    BATCH_2027_MENTORS.length + ORGANIZERS.length + COORDINATORS.length;

  return (
    <>
      <section className="page-banner">
        <WaveCanvas density={11} />
        <div className="container page-banner-inner">
          <span className="eyebrow">// 03 · student leadership &amp; contributors</span>
          <h1 className="page-banner-title">Our Team</h1>
          <p className="page-banner-subtitle">
            Meet the passionate individuals driving CyberCell BCET forward with innovation and
            dedication
          </p>
        </div>
      </section>

      {/* LEADERSHIP & SOCIAL MEDIA HANDLERS */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '3rem' }}>
          <div>
            <div className="section-header">
              <span className="section-index">01</span>
              <h2 className="section-title">Leadership Team</h2>
              <span className="section-rule" aria-hidden="true" />
            </div>
            <div className="grid-3">
              {LEADERSHIP_TEAM.map((member) => (
                <article key={member.name} className="cyber-card portrait-card">
                  <div className="portrait-frame">
                    <MemberPortrait member={member} />
                    <div>
                      {member.badge ? (
                        <span className="tag-pill" style={{ marginBottom: '0.4rem', display: 'inline-block' }}>
                          {member.badge}
                        </span>
                      ) : null}
                      <h3 style={{ fontSize: '1.18rem' }}>{member.name}</h3>
                      <p className="member-tile-role">{member.role}</p>
                      <p className="pillar-desc" style={{ fontSize: '0.85rem', marginTop: '0.15rem' }}>
                        {member.department}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="section-header">
              <span className="section-index">02</span>
              <h2 className="section-title">Social Media Handlers</h2>
              <span className="section-rule" aria-hidden="true" />
            </div>
            <div className="grid-3">
              {SOCIAL_MEDIA_HANDLERS.map((member) => (
                <article key={member.name} className="cyber-card portrait-card">
                  <div className="portrait-frame">
                    <MemberPortrait member={member} />
                    <div>
                      {member.badge ? (
                        <span className="tag-pill" style={{ marginBottom: '0.4rem', display: 'inline-block' }}>
                          {member.badge}
                        </span>
                      ) : null}
                      <h3 style={{ fontSize: '1.18rem' }}>{member.name}</h3>
                      <p className="member-tile-role">{member.role}</p>
                      <p className="pillar-desc" style={{ fontSize: '0.85rem', marginTop: '0.15rem' }}>
                        {member.department}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="section-header">
              <span className="section-index">03</span>
              <h2 className="section-title">Founders &amp; Faculty Advisors</h2>
              <span className="section-rule" aria-hidden="true" />
            </div>
            <div className="grid-2" style={{ marginBottom: '1rem' }}>
              {FOUNDERS.map((m) => (
                <div key={m.name} className="member-tile">
                  <div>
                    <div className="member-tile-name">{m.name}</div>
                    <div className="member-tile-role">{m.role}</div>
                  </div>
                  <span className="member-tile-dept">{m.department}</span>
                </div>
              ))}
            </div>
            <div className="grid-3">
              {FACULTIES.map((m) => (
                <div key={m.name} className="member-tile">
                  <div>
                    <div className="member-tile-name">{m.name}</div>
                    <div className="member-tile-role">{m.role}</div>
                  </div>
                  <span className="member-tile-dept">{m.department}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE TEAM ROSTER */}
      <section
        className="section"
        style={{ borderTop: '1px solid var(--line)', background: 'var(--surface-2)' }}
      >
        <div className="container">
          <div className="section-header">
            <span className="section-index">04</span>
            <h2 className="section-title">Core Team Members</h2>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="search-toolbar">
            <div className="filter-tabs" role="group" aria-label="Filter core team by role">
              <button
                type="button"
                className="filter-tab"
                aria-pressed={tab === 'all'}
                onClick={() => setTab('all')}
              >
                All ({totalCore})
              </button>
              <button
                type="button"
                className="filter-tab"
                aria-pressed={tab === 'mentors'}
                onClick={() => setTab('mentors')}
              >
                Mentors ({BATCH_2027_MENTORS.length})
              </button>
              <button
                type="button"
                className="filter-tab"
                aria-pressed={tab === 'organizers'}
                onClick={() => setTab('organizers')}
              >
                Organizers ({ORGANIZERS.length})
              </button>
              <button
                type="button"
                className="filter-tab"
                aria-pressed={tab === 'coordinators'}
                onClick={() => setTab('coordinators')}
              >
                Coordinators ({COORDINATORS.length})
              </button>
            </div>

            <div className="search-box-wrap">
              <Search size={16} className="search-box-icon" aria-hidden="true" />
              <label htmlFor="team-search" className="visually-hidden">
                Search team members by name or department
              </label>
              <input
                id="team-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or department..."
                className="search-box-input"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gap: '2.25rem' }}>
            {(tab === 'all' || tab === 'mentors') && mentors.length > 0 ? (
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
                  // mentors ({mentors.length})
                </span>
                <div className="roster-grid">
                  {mentors.map((m) => (
                    <div key={m.name} className="member-tile">
                      <div className="member-tile-name">{m.name}</div>
                      <span className="member-tile-dept">{m.department}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {(tab === 'all' || tab === 'organizers') && organizers.length > 0 ? (
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
                  // organizers ({organizers.length})
                </span>
                <div className="roster-grid">
                  {organizers.map((m) => (
                    <div key={m.name} className="member-tile">
                      <div className="member-tile-name">{m.name}</div>
                      <span className="member-tile-dept">{m.department}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {(tab === 'all' || tab === 'coordinators') && coordinators.length > 0 ? (
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
                  // coordinators ({coordinators.length})
                </span>
                <div className="roster-grid">
                  {coordinators.map((m) => (
                    <div key={m.name} className="member-tile">
                      <div className="member-tile-name">{m.name}</div>
                      <span className="member-tile-dept">{m.department}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {mentors.length === 0 && organizers.length === 0 && coordinators.length === 0 ? (
              <div className="cyber-card">
                <p className="pillar-desc">No team members matched &ldquo;{query}&rdquo;.</p>
              </div>
            ) : null}
          </div>

          <div className="cta-strip dot-surface" style={{ marginTop: '2.5rem' }}>
            <div>
              <span className="eyebrow">Become Part of CyberCell</span>
              <h3 style={{ fontSize: '1.5rem', marginTop: '0.35rem' }}>Want to Join Our Team?</h3>
              <div className="tag-list" style={{ marginTop: '0.75rem' }}>
                <span className="tag-pill">Learn &amp; Grow</span>
                <span className="tag-pill">Network</span>
                <span className="tag-pill">Recognition</span>
              </div>
            </div>
            <Link to="/contact#contactForm" className="btn btn-accent">
              <span>Contact Us</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
