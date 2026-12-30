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
    room: 'Plaza 1 room, DoubleTree\u00a0by\u00a0Hilton',
  },
  about: {
    title: 'Trick-taking and its cousins',
    body: [
      'Make local history with the inaugural Midwest Trick-taking Con. Join us for a weekend celebrating the joy of playing trick taking and card shedding games.',
      'Whether you’ve been a fan for years or just getting into the hobby there’s something for you.',
      'Are you ready to make history?',
    ],
  },
  price: '$40 for the weekend',
  contactEmail: 'midwesttricktaking@gmail.com',
  registrationUrl: 'https://forms.gle/HdGGCMaGNeMxsN3KA',
  logoCredit: { name: 'Zoe Cappallo', url: 'https://cappallo.ca/' },
  hotel: {
    name: 'DoubleTree by Hilton Hotel Bloomington - Minneapolis South',
    rate: '$149 per night',
    bookBy: 'July 5, 2027',
    blurb:
      'The hotel runs a shuttle between MSP airport and the front door. There are several restaurants nearby to choose from.',
    blockUrl:
      'https://www.hilton.com/en/attend-my-event/mspbsdt-mat-917c35e6-e70e-4607-8e89-8b841021eed5/',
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
  ],
  // A string answer is a paragraph; an array is a bulleted list.
  faq: [
    {
      question: 'What is the code of conduct – and how will it be enforced?',
      answer: [
        'All attendee venue guidelines apply.',
        'The convention planning team reserves the right to remove an attendee for 1) violating any local laws or facility rules, 2) failing to comply with the instructions of convention or hotel staff, 3) endangering the physical or emotional safety of oneself or others, 4) threatening, stealing, cheating, or harassing others [including hate speech], or 5) failing to follow common-sense guidelines for mature conduct.',
      ],
    },
    {
      question: 'What kind of swag will there be?',
      answer:
        'We will be doing giveaways and raffles. Games will be TBD. Also every attendee will receive a custom sheepshead deck, designed by one of our hosts.',
    },
    {
      question: 'Will masks be required? What is the COVID policy?',
      answer:
        'We will follow Minnesota policy. There is no mask policy in place at the venue currently.',
    },
    {
      question: 'General notes',
      answer: [
        'Attendees are expected to adhere to the venue’s policies and requests of convention hosts. Violation of these rules will result in immediate expulsion from the convention without refund at the discretion of the convention hosts.',
        'By attending Midwest Trick Taking Con, you acknowledge and agree that photographs and/or video may be taken of you during the event. These images and recordings may be used by Midwest Trick Taking Con organizers for promotional, educational, or other purposes in print and digital media, including but not limited to websites, social media, and marketing materials, without further notice or compensation.',
      ],
    },
  ] as { question: string; answer: string | string[] }[],
  sponsors: [{ name: 'Twin Cities Cardboard Crew' }],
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
