export const content = {
  name: 'Midwest Trick Taking Con',
  dates: {
    days: 'Friday to Sunday',
    start: '2027-07-23T16:00:00',
    end: '2027-07-25T15:00:00',
  },
  venue: {
    street: '7800 Normandale Blvd',
    city: 'Minneapolis, MN 55439',
  },
  about: {
    title: 'Trick-taking and its cousins',
    body: [
      'Make local history with the inaugural Midwest Trick-taking Con. Join us for a weekend celebrating the joy of playing trick taking and card shedding games.',
      'Whether you’ve been a fan for years or just getting into the hobby there’s something for you.',
      'Are you ready to make history? Sign up at the link below.',
    ],
  },
  price: '$40 for the weekend',
  contactEmail: 'midwesttricktaking@gmail.com',
  registrationUrl: '',
  logoCredit: { name: 'Zoe Cappallo', url: 'https://cappallo.ca/' },
  hotel: {
    name: 'DoubleTree by Hilton Hotel Bloomington - Minneapolis South',
    rate: '$149 per night',
    bookBy: 'July 5, 2027',
    shuttle: 'The hotel runs a shuttle between MSP airport and the front door.',
    blockUrl:
      'https://links.h6.hilton.com/f/a/oZMVaepzZm1KrrVjaPB8xQ~~/AAQRxRA~/-mX3WhPck4IGBL2aUJFhybO2Cl8t5KFSM9J29HeLtRgt7tcRxDAhZsoSImVGYxb4sYzfDjKujf3i3M0-nJGvQuDG8N0Gl6tzZrNbp1Mc5wTAafu0T5OQ4B1voikd03FNcIFuGdlYnxIA28etFWv3TkCeH2XwItyNpRxn_A-jNjZJ3oCIDEj0LCEJd8gG7A3-',
  },
  schedule: [
    {
      date: '2027-07-23',
      label: 'Friday, July 23',
      open: '2027-07-23T16:00',
      close: '2027-07-24T01:00',
      registration: '2027-07-23T16:00',
    },
    {
      date: '2027-07-24',
      label: 'Saturday, July 24',
      open: '2027-07-24T08:00',
      close: '2027-07-25T01:00',
    },
    {
      date: '2027-07-25',
      label: 'Sunday, July 25',
      open: '2027-07-25T08:00',
      close: '2027-07-25T15:00',
    },
  ],
  activities: [
    {
      title: 'Open play',
      description: 'Bring your own cards or borrow ours from a library of over 500 card games!',
      link: 'https://boardgamegeek.com/geeklist/378447/midwest-trick-taking-con-library',
      linkLabel: 'See the library on BoardGameGeek',
    },
    {
      title: 'Teaching sessions',
      description: 'Sit down with someone who knows the game and learn it in one hand.',
    },
    {
      title: 'Tournaments',
      description:
        'Play in tournaments throughout the weekend to prove you’re the best. Formats announced closer to the date.',
    },
  ],
};

export const clockTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

export const weekdayName = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { weekday: 'long' });

const monthDay = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

export const dateRange = (startIso: string, endIso: string) => {
  const start = new Date(startIso);
  const end = new Date(endIso);
  return {
    from: monthDay(start),
    to: end.getMonth() === start.getMonth() ? String(end.getDate()) : monthDay(end),
    year: start.getFullYear(),
  };
};

export const dates = dateRange(content.dates.start, content.dates.end);

export const crossesMidnight = (day: { date: string; close: string }) =>
  day.close.slice(0, 10) !== day.date;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${content.venue.street}, ${content.venue.city}`
)}`;

export const registerHref = content.registrationUrl || '#about';

export const linkProps = (href: string) =>
  href.startsWith('http') ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href };

export const mailtoHref = content.contactEmail ? `mailto:${content.contactEmail}` : '';

// DTEND is exclusive in RFC 5545, so it is the day after the last day.
export const icsDay = (iso: string, plusDays = 0) => {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + plusDays);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
};

// RFC 5545 gives backslash, semicolon and comma a meaning inside a TEXT value, so
// an unescaped comma in the address makes strict readers truncate it.
export const icsText = (value: string) =>
  value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,');

export const icsFile = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Midwest Trick Taking Con//EN',
  'BEGIN:VEVENT',
  'UID:midwest-trick-taking-con-2027@midwesttricktaking.com',
  'DTSTAMP:20261201T000000Z',
  `DTSTART;VALUE=DATE:${icsDay(content.dates.start)}`,
  `DTEND;VALUE=DATE:${icsDay(content.dates.end, 1)}`,
  `SUMMARY:${icsText(content.name)}`,
  `LOCATION:${icsText(`${content.venue.street}, ${content.venue.city}`)}`,
  'END:VEVENT',
  'END:VCALENDAR',
  // RFC 5545 ends every content line, the last one included, with CRLF.
  '',
].join('\r\n');

export const calendarHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsFile)}`;

export const libraryWide = {
  file: 'full_library',
  width: 800,
  height: 450,
  alt: 'All five shelving units of the convention game library standing side by side, holding several hundred boxed games.',
};
