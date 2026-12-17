import { Clock, Users, ArrowUpRight } from 'lucide-react';
import type { ClubEvent } from '../data/events';
import { CalendarActions } from './CalendarActions';

interface EventCardProps {
  event: ClubEvent;
  onInspect: (event: ClubEvent) => void;
}

export function EventCard({ event, onInspect }: EventCardProps) {
  return (
    <article className="cyber-card event-card">
      <div style={{ display: 'grid', gap: '0.85rem' }}>
        <div className="event-meta-top">
          <span className="event-date-tag">
            {event.dateLabel} · {event.year}
          </span>
          <span className={`status-pill ${event.status === 'upcoming' ? 'is-live' : ''}`}>
            {event.status === 'upcoming' ? (
              <span className="status-dot is-pulsing" aria-hidden="true" />
            ) : null}
            <span>{event.status === 'upcoming' ? 'Upcoming' : 'Archive'}</span>
          </span>
        </div>

        <h3 className="event-title">{event.title}</h3>
        <p className="pillar-desc">{event.description}</p>

        <div className="event-specs">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Users size={14} aria-hidden="true" />
            {event.seats}
          </span>
          {event.duration ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={14} aria-hidden="true" />
              {event.duration}
            </span>
          ) : null}
        </div>

        <div className="tag-list">
          {event.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="event-actions">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onInspect(event)}
          aria-label={`View details for ${event.title}`}
        >
          <span>Details</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </button>

        <CalendarActions event={event} showTbaNotice />
      </div>
    </article>
  );
}
