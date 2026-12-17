import type { ClubEvent } from '../data/events';

const VENUE_LOCATION =
  'Bengal College of Engineering and Technology, Durgapur, West Bengal 713212';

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
    details: `${event.description} (${event.seats}) — CyberCell BCET`,
    location: VENUE_LOCATION,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}


export function downloadEventIcs(event: ClubEvent): void {
  if (!event.isoDate) return;
  const span = getDateSpan(event.isoDate);
  if (!span) return;

  const cleanSummary = event.title.replace(/[\r\n,;]/g, ' ');
  const cleanDesc = `${event.description} (${event.seats}) — CyberCell BCET`.replace(
    /[\r\n]/g,
    ' ',
  );

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CyberCell BCET//Events Calendar//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}@cybercellbcet.web.app`,
    `DTSTART;VALUE=DATE:${span.start}`,
    `DTEND;VALUE=DATE:${span.end}`,
    `SUMMARY:${cleanSummary}`,
    `DESCRIPTION:${cleanDesc}`,
    `LOCATION:${VENUE_LOCATION}`,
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
  URL.revokeObjectURL(url);
}
