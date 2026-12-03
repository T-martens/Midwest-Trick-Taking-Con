// All site copy and links live here. An empty string is a detail we don't have yet:
// the page shows a dashed placeholder for it, or leaves it out.
export const content = {
  name: 'Midwest Trick Taking Con',
  dates: {
    label: 'July 23 to 25, 2027',
    days: 'Friday to Sunday',
    // ISO 8601 requires the T separator; a space is valid HTML but third-party
    // calendar and rich-result parsers reject it.
    start: '2027-07-23T16:00:00',
    end: '2027-07-25T16:00:00',
  },
  venue: {
    street: '7800 Normandale Blvd',
    city: 'Minneapolis, MN 55439',
  },
  about: {
    title: 'Trick-taking and its cousins',
    body: [
      'Most conventions give the genre a corner. This one gives it the whole weekend. From Friday afternoon to Sunday afternoon, the room is trick-takers old and new, plus the climbing and shedding games that grew out of the same idea: you follow what the last player led, or you get out of the way.',
      'It is also the first one located in the Midwest, which has its own history of appreciating the genre. The convention is a chance to meet other players, learn new games, and play the ones you already know.',
    ],
  },
  price: '$40 for the weekend',
  contactEmail: 'midwesttricktaking@gmail.com',
  registrationUrl: '', // TODO: Google Form link
  hotel: {
    name: 'DoubleTree by Hilton Hotel Bloomington - Minneapolis South',
    rate: '$149 per night',
    bookBy: 'July 5, 2027',
    shuttle: 'The hotel runs a shuttle between MSP airport and the front door.',
    blockUrl:
      'https://links.h6.hilton.com/f/a/oZMVaepzZm1KrrVjaPB8xQ~~/AAQRxRA~/-mX3WhPck4IGBL2aUJFhybO2Cl8t5KFSM9J29HeLtRgt7tcRxDAhZsoSImVGYxb4sYzfDjKujf3i3M0-nJGvQuDG8N0Gl6tzZrNbp1Mc5wTAafu0T5OQ4B1voikd03FNcIFuGdlYnxIA28etFWv3TkCeH2XwItyNpRxn_A-jNjZJ3oCIDEj0LCEJd8gG7A3-',
  },
  activities: [
    {
      title: 'Open play',
      description:
        'Trick taking games like Nokosu Dice, 3 Tricky Pigs, Bid Coin, Quashars and Rebel Princess. Climbing and shedding games like Scout, Tabletop Climber, Many Stories Mansion, and Loners. Plus more than 550 others in the library. Bring a game or borrow one, then find a table.',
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
        'Bracketed play for the games with a competitive scene. Formats announced closer to the date.',
    },
  ],
};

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
// 16:00 Friday to 16:00 Sunday: people add this to decide whether the weekend is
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
