import { Calendar, ExternalLink } from 'lucide-react';
import type { ClubEvent } from '../data/events';
import { downloadEventIcs, getGoogleCalendarUrl } from '../utils/calendar';

interface CalendarActionsProps {
  event: ClubEvent;
  showTbaNotice?: boolean;
}

export function CalendarActions({ event, showTbaNotice = false }: CalendarActionsProps) {
  if (event.status !== 'upcoming') return null;

  const googleUrl = getGoogleCalendarUrl(event);
  if (!googleUrl) {
    return showTbaNotice ? (
      <span className="status-pill" aria-label="Event date to be announced">
        <span>Date TBA</span>
      </span>
    ) : null;
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      <a
        href={googleUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-accent btn-sm"
      >
        <Calendar size={14} aria-hidden="true" />
        <span>Google Calendar</span>
        <ExternalLink size={12} aria-hidden="true" />
      </a>
      <button
        type="button"
        className="btn btn-ghost btn-sm"
        onClick={() => downloadEventIcs(event)}
      >
        <Calendar size={14} aria-hidden="true" />
        <span>Phone (.ics)</span>
      </button>
    </div>
  );
}
