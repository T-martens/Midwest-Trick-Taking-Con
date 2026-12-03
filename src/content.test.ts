import { calendarHref, icsDay, icsFile, icsText } from './content';

test('the calendar covers all three days', () => {
  // DTEND is exclusive, so the 26th is what makes the 25th the last day.
  expect(icsFile).toContain('DTSTART;VALUE=DATE:20270723');
  expect(icsFile).toContain('DTEND;VALUE=DATE:20270726');
});

test('icsDay ignores the time and rolls the month over correctly', () => {
  expect(icsDay('2027-07-25T16:00:00')).toBe('20270725');
  expect(icsDay('2027-07-31T16:00:00', 1)).toBe('20270801');
});

test('commas in the address are escaped so readers keep the whole value', () => {
  expect(icsText('7800 Normandale Blvd, Minneapolis, MN 55439')).toBe(
    '7800 Normandale Blvd\\, Minneapolis\\, MN 55439'
  );
  expect(icsText(String.raw`a;b\c`)).toBe(String.raw`a\;b\\c`);
  expect(icsFile).toContain('LOCATION:7800 Normandale Blvd\\, Minneapolis\\, MN 55439');
});

test('the file ends with CRLF and is served as a calendar data URI', () => {
  expect(icsFile.endsWith('END:VCALENDAR\r\n')).toBe(true);
  expect(calendarHref.startsWith('data:text/calendar;charset=utf-8,')).toBe(true);
});
