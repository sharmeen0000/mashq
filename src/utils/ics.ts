export interface IcsEventOptions {
  title: string;
  description: string;
  startDate: Date;
  durationMinutes?: number;
}

export function generateIcsFile({
  title,
  description,
  startDate,
  durationMinutes = 30,
}: IcsEventOptions): void {
  const formatDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const startFormatted = formatDate(startDate);
  const endDate = new Date(startDate.getTime() + durationMinutes * 60 * 1000);
  const endFormatted = formatDate(endDate);

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mashq//First Real Try//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:mashq-${Date.now()}@mashq.app`,
    `DTSTAMP:${formatDate(new Date())}`,
    `DTSTART:${startFormatted}`,
    `DTEND:${endFormatted}`,
    `SUMMARY:${title.replace(/[,\n]/g, ' ')}`,
    `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'mashq-first-real-try.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
