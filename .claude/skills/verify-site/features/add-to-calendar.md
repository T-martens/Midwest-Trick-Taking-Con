# Add to calendar

The footer's `Add to calendar` button downloads `midwest-trick-taking-con-2027.ics`, an all-day
event from July 23 to 25, 2027 at the venue. The file is built into the page, so there is no
server request.

## Sub-features

- `ics-download`: the link carries `download="midwest-trick-taking-con-2027.ics"` and a `data:text/calendar` href.
- `ics-content`: the decoded file is valid. Dates are July 23 to 25 (DTEND exclusive), the location is escaped, and lines end in CRLF.
- `ics-footer-facts`: the footer's When and Where agree with the file.

## How to get to it (user POV)

- Scroll to the footer ("Put it on your calendar.") and choose `Add to calendar`.

## Driving it with the built-in browser

Preconditions:

- Baseline from the README at any width.

- **Link.** `find` "Add to calendar" and read its ref. `javascript_tool`
  `(a => [a.getAttribute('download'), a.href.slice(0, 32)])(document.querySelector('a[download]'))`
  returns the filename and `data:text/calendar;charset=utf-8,`.
- **File content.** `javascript_tool`
  `decodeURIComponent(document.querySelector('a[download]').href.split(',').slice(1).join(','))`
  returns the file. It contains `DTSTART;VALUE=DATE:20270723`, `DTEND;VALUE=DATE:20270726`,
  `SUMMARY:Midwest Trick Taking Con`, and a `LOCATION:` line with its comma escaped as `\,`. Every
  line ends in `\r\n`, the last one included.
- **Footer facts.** `read_page` of the footer shows When and Where matching the file's dates and location.
- **Proof.** Write the decoded file and the footer facts to `.verify/evidence/add-to-calendar.txt`.

## Gotchas

- Clicking the button starts a real download, which may prompt outside the page. Decoding the
  `href` proves the same bytes the click would save. Click it only if the run must prove the
  download itself, and say where the file landed.
- The href is split on commas, and the escaped location contains commas. Re-join everything after the first one (as above).
