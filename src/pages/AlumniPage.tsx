import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ALUMNI_BATCHES } from '../data/alumni';
import { WaveCanvas } from '../components/WaveCanvas';

export function AlumniPage() {
  const [selectedBatch, setSelectedBatch] = useState<string>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const totalAlumni = useMemo(
    () => ALUMNI_BATCHES.reduce((acc, b) => acc + b.members.length, 0),
    [],
  );

  const visibleBatches = useMemo(() => {
    return ALUMNI_BATCHES.filter(
      (b) => selectedBatch === 'all' || b.year === selectedBatch,
    )
      .map((batch) => ({
        ...batch,
        members: normalizedQuery
          ? batch.members.filter(
              (m) =>
                m.name.toLowerCase().includes(normalizedQuery) ||
                m.department.toLowerCase().includes(normalizedQuery) ||
                (m.role?.toLowerCase().includes(normalizedQuery) ?? false),
            )
          : batch.members,
      }))
      .filter((b) => b.members.length > 0);
  }, [normalizedQuery, selectedBatch]);

  return (
    <>
      <section className="page-banner">
        <WaveCanvas density={11} />
        <div className="container page-banner-inner">
          <span className="eyebrow">// 04 · graduate network · 2022–2026</span>
          <h1 className="page-banner-title">Our Alumni</h1>
          <p className="page-banner-subtitle">
            Meet the passionate individuals driving CyberCell BCET forward with innovation and
            dedication
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="search-toolbar">
            <div className="filter-tabs" role="group" aria-label="Filter alumni by graduation batch">
              <button
                type="button"
                className="filter-tab"
                aria-pressed={selectedBatch === 'all'}
                onClick={() => setSelectedBatch('all')}
              >
                All Batches ({totalAlumni})
              </button>
              {ALUMNI_BATCHES.map((batch) => (
                <button
                  key={batch.year}
                  type="button"
                  className="filter-tab"
                  aria-pressed={selectedBatch === batch.year}
                  onClick={() => setSelectedBatch(batch.year)}
                >
                  {batch.label} ({batch.members.length})
                </button>
              ))}
            </div>

            <div className="search-box-wrap">
              <Search size={16} className="search-box-icon" aria-hidden="true" />
              <label htmlFor="alumni-search" className="visually-hidden">
                Search alumni by name, role, or department
              </label>
              <input
                id="alumni-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, role, or dept..."
                className="search-box-input"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gap: '3rem' }}>
            {visibleBatches.map((batch) => (
              <div key={batch.year}>
                <div className="section-header">
                  <span className="section-index">{batch.year}</span>
                  <h2 className="section-title">{batch.label}</h2>
                  <span className="section-rule" aria-hidden="true" />
                  <span className="tag-pill">{batch.members.length} alumni</span>
                </div>

                <div className="roster-grid">
                  {batch.members.map((member) => (
                    <div key={`${batch.year}-${member.name}`} className="member-tile">
                      <div>
                        <div className="member-tile-name">{member.name}</div>
                        {member.role ? (
                          <div className="member-tile-role">{member.role}</div>
                        ) : null}
                      </div>
                      <span className="member-tile-dept">{member.department}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {visibleBatches.length === 0 ? (
              <div className="cyber-card">
                <p className="pillar-desc">No alumni matched &ldquo;{query}&rdquo;.</p>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
