// All site copy and links live here. An empty string is a detail we don't have yet:
// the page shows a dashed placeholder for it, or leaves it out.
export const content = {
  name: 'Midwest Trick Taking Con',
  dates: {
    days: 'Friday to Sunday',
    // ISO 8601 requires the T separator; a space is valid HTML but third-party
    // calendar and rich-result parsers reject it.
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
  registrationUrl: '', // TODO: Google Form link
  logoCredit: { name: 'Zoe Cappallo', url: 'https://cappallo.ca/' },
  hotel: {
    name: 'DoubleTree by Hilton Hotel Bloomington - Minneapolis South',
    rate: '$149 per night',
    bookBy: 'July 5, 2027',
    shuttle: 'The hotel runs a shuttle between MSP airport and the front door.',
    blockUrl:
      'https://links.h6.hilton.com/f/a/oZMVaepzZm1KrrVjaPB8xQ~~/AAQRxRA~/-mX3WhPck4IGBL2aUJFhybO2Cl8t5KFSM9J29HeLtRgt7tcRxDAhZsoSImVGYxb4sYzfDjKujf3i3M0-nJGvQuDG8N0Gl6tzZrNbp1Mc5wTAafu0T5OQ4B1voikd03FNcIFuGdlYnxIA28etFWv3TkCeH2XwItyNpRxn_A-jNjZJ3oCIDEj0LCEJd8gG7A3-',
  },
  // One row per day. `close` carries the NEXT calendar date on the two nights
  // that run past midnight — dating a 1 AM close to its opening day would put
  // the close seven hours before the open. `registration` is Friday-only.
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
      link: 'https://boardgamegeek.com/geeklist/378447/midwest-trick-taking-con-library', // this is the BGG Geeklist for the library, which is a curated list of games that will be available to play at the con
      linkLabel: 'See the library on BoardGameGeek',
    },
    // Teaching sits second on purpose: PRODUCT.md says newcomers must not have to
    // read past the competitive track to find out that someone will teach them.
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

// Formatted as en-US regardless of the viewer's locale - a Minneapolis
// convention reads "4:00 PM", not "16:00". Parsing is floating-local (no
// offset, like content.dates), so parse and format stay self-consistent.
export const clockTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

export const weekdayName = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { weekday: 'long' });

// Every displayed date comes from start/end, so the hero and footer cannot disagree.
// shortcut: "July 23 to 25" assumes start and end share a month; name the end month if they ever don't.
export const dates = {
  from: new Date(content.dates.start).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  }),
  to: new Date(content.dates.end).getDate(),
  year: new Date(content.dates.start).getFullYear(),
};

// A close past midnight lands on a later date than the day it belongs to, and
// the visible text has to name that day: "1:00 AM" under "Saturday, July 24"
// otherwise reads as seven hours before the room opened.
export const crossesMidnight = (day: { date: string; close: string }) =>
  day.close.slice(0, 10) !== day.date;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${content.venue.street}, ${content.venue.city}`
)}`;

// Until the Google Form exists, Register points at the first section on the page.
export const registerHref = content.registrationUrl || '#about';

// Off-site links open in a new tab; in-page anchors don't.
export const linkProps = (href: string) =>
  href.startsWith('http') ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href };

export const mailtoHref = content.contactEmail ? `mailto:${content.contactEmail}` : '';

// Served as a data URI so the static site needs no backend.
//
// Deliberately an all-day event covering all three days, even though the con runs
// 16:00 Friday to 15:00 Sunday: people add this to decide whether the weekend is
// free, and a timed block would leave Friday morning looking available to someone
// who still has to travel. Change it only if attendees ask for the real hours.
//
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

// The establishing shot of the real library, taken on the owner's phone. The
// 4000x2252 original lives in assets/library/ and never ships; only the
// derivatives in public/images/library are served, so the aspect ratio is
// hard-coded in the component to stop layout shift.
export const libraryWide = {
  file: 'full_library',
  alt: 'All five shelving units of the convention game library standing side by side, holding several hundred boxed games.',
};
