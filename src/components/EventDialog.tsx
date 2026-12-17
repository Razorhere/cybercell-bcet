import { Link } from 'react-router-dom';
import { Clock, Users } from 'lucide-react';
import type { ClubEvent } from '../data/events';
import { CalendarActions } from './CalendarActions';
import { CyberDialog } from './CyberDialog';

interface EventDialogProps {
  event: ClubEvent | null;
  onClose: () => void;
}

export function EventDialog({ event, onClose }: EventDialogProps) {
  return (
    <CyberDialog
      open={Boolean(event)}
      onClose={onClose}
      title={event?.title ?? ''}
      eyebrow={event ? `${event.dateLabel} · ${event.year}` : undefined}
    >
      {event ? (
        <>
          <p style={{ color: 'var(--text-2)' }}>{event.description}</p>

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

          <div style={{ display: 'grid', gap: '0.55rem' }}>
            <h2 style={{ fontSize: '0.95rem', fontFamily: 'var(--font-mono)', color: 'var(--cool)' }}>
              // highlights
            </h2>
            <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.4rem', color: 'var(--text-2)' }}>
              {event.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="tag-list">
            {event.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.5rem', alignItems: 'center' }}>
            <CalendarActions event={event} showTbaNotice />
            <Link to="/contact#contactForm" className="btn btn-primary btn-sm" onClick={onClose}>
              Ask Coordinators
            </Link>
          </div>
        </>
      ) : null}
    </CyberDialog>
  );
}
