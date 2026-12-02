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
    title: 'Nothing but trick-taking',
    body: [
      'Most conventions give the genre a corner. This one gives it the whole weekend. From Friday afternoon to Sunday afternoon, every game in the room is a trick-taker: the oldest and deepest family in cards, played by people who came for exactly that.',
      'It is also the first one. A small crew, one hotel, three days. Bring a game, borrow one of the 550 in the library, or sit down with someone who will teach you a new one in a single hand.',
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
        'Nokosu Dice, 3 Tricky Pigs, Bid Coin, Quashars, Rebel Princess, and more than 550 others in the library. Bring a game or borrow one, then find a table.',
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
      description: 'Organized competitive events running through the weekend.',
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

// An all-day 3-day event, served as a data URI so the static site needs no backend.
// DTEND is exclusive in RFC 5545, so it is the day after the last day.
const icsDay = (iso: string, plusDays = 0) => {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + plusDays);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
};

const icsFile = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Midwest Trick Taking Con//EN',
  'BEGIN:VEVENT',
  'UID:midwest-trick-taking-con-2027@midwesttricktaking.com',
  'DTSTAMP:20261201T000000Z',
  `DTSTART;VALUE=DATE:${icsDay(content.dates.start)}`,
  `DTEND;VALUE=DATE:${icsDay(content.dates.end, 1)}`,
  `SUMMARY:${content.name}`,
  `LOCATION:${content.venue.street}, ${content.venue.city}`,
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n');

export const calendarHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsFile)}`;
