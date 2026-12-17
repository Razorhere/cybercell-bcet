import { CLUB_INFO } from '../data/club';
import type { ClubEvent } from '../data/events';

const VENUE_LOCATION = `${CLUB_INFO.college}, ${CLUB_INFO.shortAddress}`;

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function formatUtcDate(date: Date): string {
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, '0'),
    String(date.getUTCDate()).padStart(2, '0'),
  ].join('');
}


function getDateSpan(dateStr: string): { start: string; end: string } | null {
  if (!/^\d{8}$/.test(dateStr)) return null;
  const day = Number(dateStr.slice(0, 2));
  const month = Number(dateStr.slice(2, 4)) - 1;
  const year = Number(dateStr.slice(4, 8));
  const startUtc = new Date(Date.UTC(year, month, day));

  if (
    startUtc.getUTCFullYear() !== year ||
    startUtc.getUTCMonth() !== month ||
    startUtc.getUTCDate() !== day
  ) {
    return null;
  }

  const endUtc = new Date(Date.UTC(year, month, day + 1));
  return { start: formatUtcDate(startUtc), end: formatUtcDate(endUtc) };
}


export function getGoogleCalendarUrl(event: ClubEvent): string | null {
  if (!event.isoDate) return null;
  const span = getDateSpan(event.isoDate);
  if (!span) return null;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${span.start}/${span.end}`,
    details: `${event.description} (${event.seats}) — ${CLUB_INFO.name}`,
    location: VENUE_LOCATION,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}


export function downloadEventIcs(event: ClubEvent): void {
  if (!event.isoDate) return;
  const span = getDateSpan(event.isoDate);
  if (!span) return;

  const cleanSummary = escapeIcsText(event.title);
  const cleanDesc = escapeIcsText(`${event.description} (${event.seats}) — ${CLUB_INFO.name}`);
  const cleanLocation = escapeIcsText(VENUE_LOCATION);

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${CLUB_INFO.name}//Events Calendar//EN`,
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}@cybercell-bcet`,
    `DTSTART;VALUE=DATE:${span.start}`,
    `DTEND;VALUE=DATE:${span.end}`,
    `SUMMARY:${cleanSummary}`,
    `DESCRIPTION:${cleanDesc}`,
    `LOCATION:${cleanLocation}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
