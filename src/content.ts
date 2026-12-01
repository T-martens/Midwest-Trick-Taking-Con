// All site copy and links live here. An empty string is a detail we don't have yet:
// the page shows a dashed placeholder for it, or leaves it out.
export const content = {
  name: 'Midwest Trick Taking Con',
  dates: {
    label: 'July 23 to 25, 2027',
    days: 'Friday to Sunday',
    start: '2027-07-23 16:00:00',
    end: '2027-07-25 16:00:00',
  },
  venue: {
    street: '7800 Normandale Blvd',
    city: 'Minneapolis, MN 55439',
  },
  registrationUrl: '', // TODO: Google Form link
  hotel: {
    name: 'DoubleTree by Hilton Hotel Bloomington - Minneapolis South',
    rate: '$149 per night',
    bookBy: 'July 5, 2027',
    shuttle: 'The hotel runs a shuttle between MSP airport and the front door.',
    blockUrl:
      'https://links.h6.hilton.com/f/a/oZMVaepzZm1KrrVjaPB8xQ~~/AAQRxRA~/-mX3WhPck4IGBL2aUJFhybO2Cl8t5KFSM9J29HeLtRgt7tcRxDAhZsoSImVGYxb4sYzfDjKujf3i3M0-nJGvQuDG8N0Gl6tzZrNbp1Mc5wTAafu0T5OQ4B1voikd03FNcIFuGdlYnxIA28etFWv3TkCeH2XwItyNpRxn_A-jNjZJ3oCIDEj0LCEJd8gG7A3-', // TODO: room block reservation link
  },
  activities: [
    {
      title: 'Open play',
      description: 'Bring a game or borrow one from the library, then find a table.',
      link: 'https://boardgamegeek.com/geeklist/378447/midwest-trick-taking-con-library', // this is the BGG Geeklist for the library, which is a curated list of games that will be available to play at the con
    },
    {
      title: 'Tournaments',
      description: 'Organized competitive events running through the weekend.',
    },
    {
      title: 'Teaching sessions',
      description: 'Sit down with someone who knows the game and learn it in one hand.',
    },
  ],
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${content.venue.street}, ${content.venue.city}`
)}`;

// Until the Google Form exists, Register points at the dates and location on this page.
export const registerHref = content.registrationUrl || '#details';

// Off-site links open in a new tab; in-page anchors don't.
export const linkProps = (href: string) =>
  href.startsWith('http') ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href };
