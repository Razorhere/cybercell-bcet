import { useCallback, useState } from 'react';
import { Bell } from 'lucide-react';
import { EVENTS, type ClubEvent } from '../data/events';
import { WaveCanvas } from '../components/WaveCanvas';
import { EventCard } from '../components/EventCard';
import { EventDialog } from '../components/EventDialog';
import { NewsletterDialog } from '../components/NewsletterDialog';
import { CalendarActions } from '../components/CalendarActions';

type FilterType = 'all' | 'upcoming' | ClubEvent['category'];

export function EventsPage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null);
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  const closeEventDialog = useCallback(() => setSelectedEvent(null), []);
  const closeNewsletterDialog = useCallback(() => setNewsletterOpen(false), []);

  const visibleEvents = EVENTS.filter((ev) => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return ev.status === 'upcoming';
    return ev.category === filter;
  });

  const upcomingEvent = EVENTS.find((ev) => ev.status === 'upcoming');

  return (
    <>
      <section className="page-banner">
        <WaveCanvas density={11} />
        <div className="container page-banner-inner">
          <span className="eyebrow">// 02 · workshops, bootcamps &amp; cyberverse</span>
          <h1 className="page-banner-title">Events &amp; Activities</h1>
          <p className="page-banner-subtitle">
            Join us for exciting cybersecurity events, workshops, and competitions throughout the
            year
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {upcomingEvent ? (
            <div className="newsletter-banner dot-surface" style={{ marginTop: 0, marginBottom: '2rem' }}>
              <div>
                <span className="status-pill is-live">
                  <span className="status-dot is-pulsing" aria-hidden="true" />
                  <span>Next Flagship</span>
                </span>
                <h2 style={{ fontSize: '1.35rem', marginTop: '0.5rem' }}>{upcomingEvent.title}</h2>
                <p className="pillar-desc">
                  {upcomingEvent.dateLabel} · {upcomingEvent.seats} · {upcomingEvent.description}
                </p>
              </div>
              <CalendarActions event={upcomingEvent} showTbaNotice />
            </div>
          ) : null}

          <div className="filter-bar">
            <div className="filter-tabs" role="group" aria-label="Filter events by category">
              <button
                type="button"
                className="filter-tab"
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                All ({EVENTS.length})
              </button>
              <button
                type="button"
                className="filter-tab"
                aria-pressed={filter === 'upcoming'}
                onClick={() => setFilter('upcoming')}
              >
                Upcoming
              </button>
              <button
                type="button"
                className="filter-tab"
                aria-pressed={filter === 'annual'}
                onClick={() => setFilter('annual')}
              >
                CYBERVERSE
              </button>
              <button
                type="button"
                className="filter-tab"
                aria-pressed={filter === 'bootcamp'}
                onClick={() => setFilter('bootcamp')}
              >
                Bootcamps
              </button>
              <button
                type="button"
                className="filter-tab"
                aria-pressed={filter === 'workshop'}
                onClick={() => setFilter('workshop')}
              >
                Workshops
              </button>
              <button
                type="button"
                className="filter-tab"
                aria-pressed={filter === 'recruitment'}
                onClick={() => setFilter('recruitment')}
              >
                Recruitment
              </button>
            </div>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setNewsletterOpen(true)}
            >
              <Bell size={14} aria-hidden="true" />
              <span>Subscribe to Newsletter</span>
            </button>
          </div>

          <h2 className="visually-hidden">Event Catalog</h2>
          <div className="grid-3">
            {visibleEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} onInspect={setSelectedEvent} />
            ))}
          </div>
        </div>
      </section>

      <EventDialog event={selectedEvent} onClose={closeEventDialog} />

      <NewsletterDialog
        open={newsletterOpen}
        onClose={closeNewsletterDialog}
        title="Event Dispatch Subscription"
      />
    </>
  );
}
