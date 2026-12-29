import {
  calendarHref,
  content,
  crossesMidnight,
  dateRange,
  dates,
  icsDay,
  icsFile,
  icsText,
  registerHref,
} from './content';

test('displayed dates are derived from start and end', () => {
  expect(`${dates.from} to ${dates.to}, ${dates.year}`).toBe('July 23 to 25, 2027');
  const crossing = dateRange('2027-07-30T16:00:00', '2027-08-01T15:00:00');
  expect(`${crossing.from} to ${crossing.to}`).toBe('July 30 to August 1');
});

test('the calendar covers all three days', () => {
  // DTEND is exclusive, so the 26th is what makes the 25th the last day.
  expect(icsFile).toContain('DTSTART;VALUE=DATE:20270723');
  expect(icsFile).toContain('DTEND;VALUE=DATE:20270726');
});

test('icsDay ignores the time and rolls the month over correctly', () => {
  expect(icsDay('2027-07-25T15:00:00')).toBe('20270725');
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

test('every scheduled day runs forwards, including the two nights past midnight', () => {
  expect(content.schedule.map((d) => d.date)).toEqual(['2027-07-23', '2027-07-24', '2027-07-25']);

  content.schedule.forEach((day) => {
    expect(day.open.startsWith(day.date)).toBe(true);
    expect(Date.parse(day.close)).toBeGreaterThan(Date.parse(day.open));
  });

  expect(content.schedule.map(crossesMidnight)).toEqual([true, true, false]);
  expect(content.schedule.map((d) => d.close)).toEqual([
    '2027-07-24T01:00',
    '2027-07-25T01:00',
    '2027-07-25T15:00',
  ]);
});

test('registration is a Friday-only fact', () => {
  const withRegistration = content.schedule.filter((d) => 'registration' in d);
  expect(withRegistration.map((d) => d.date)).toEqual(['2027-07-23']);
});

test('registration and the hotel block point at live https pages', () => {
  expect(registerHref).toMatch(/^https:\/\//);
  expect(content.hotel.blockUrl).toMatch(/^https:\/\//);
});

test('the calendar event carries the identifiers RFC 5545 requires', () => {
  expect(icsFile).toMatch(/\r\nUID:\S+\r\n/);
  expect(icsFile).toMatch(/\r\nDTSTAMP:\d{8}T\d{6}Z\r\n/);
});
