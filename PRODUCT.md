# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, both intended, with different jobs to do on the site.

**Travelling trick-taking fans.** The people who already play Tichu, Skull King, Sheepshead,
Bridge variants and the long tail of the genre, and who follow it on BoardGameGeek. They arrive
having heard a con exists for the one genre they care most about, and the decision in front of
them is whether to commit a July 2027 weekend and fly or drive to Minneapolis for it. Their job:
confirm this is serious enough to travel for, then get the date, the hotel and the registration
handled. Genre literacy can be assumed — they are not being taught what trick-taking is.

**Newer players.** People curious about the genre or new to it, including regional gamers and
local card players who haven't played a modern trick-taker. Their job: understand what this
weekend actually is, and find out whether someone will teach them. The teaching-sessions track and
the borrowable game library are the concrete answers, and both must be easy to find rather than
buried as a third bullet.

Neither audience is served by a page aimed only at the other. The enthusiast must not have to read
past beginner explanation to reach the facts, and the newcomer must not be left to infer that they
would be out of place. Where the two genuinely conflict, make room for the newcomer with an extra
path rather than by diluting the specifics the enthusiast came for.

## Product Purpose

A website for the Midwest Trick Taking Con, the first annual convention for trick-taking card
games, July 23–25 2027 in Minneapolis.

Success between now and the event is **year-one awareness**: the trick-taking world knows this
exists and the date is on calendars. Registration volume is explicitly secondary. The site's job is
to be found, understood in one pass, believed, and remembered — not to maximize a funnel.

## Positioning

A convention devoted entirely to trick-taking and the climbing and shedding games beside it, not a
genre track inside a general board game con. Three days of nothing but that family of card games,
in one hotel, in the upper midwest. That commitment is the claim a neighboring event could not
truthfully copy. The scope is deliberately the family, not the single mechanism: a climber like
Scout belongs because it shares the follow-or-pass logic, while an unrelated card game does not.

## Operating Context

- **Dates:** July 23–25, 2027 (Friday–Sunday). Start 16:00 Friday, end 16:00 Sunday.
- **Venue:** 7800 Normandale Blvd, Minneapolis, MN 55439.
- **Hotel:** DoubleTree by Hilton Bloomington – Minneapolis South. Room block at $149/night, book by
  July 5 2027, with an airport shuttle between MSP and the front door. The block has a real
  reservation link (in `src/content.ts`).
- **Game library:** a curated BoardGameGeek geeklist of titles that will be available to borrow
  on site, over 550 of them. Trick-takers old and new, plus climbing and shedding games such as
  Scout, Tabletop Climber, Many Stories Mansion and Loners. Attendees also bring their own games.
- **Activity tracks:** open play, tournaments, teaching sessions. Subject to slight change.
- Attendees are deciding on travel and lodging, so dates, address and the hotel deadline are
  load-bearing facts, not decoration.

## Capabilities and Constraints

- Client-only React 19 + TypeScript single-page site, bundled with Webpack 5. No backend, no CMS,
  no database. Anything dynamic has to be a third-party link.
- **All copy and links live in `src/content.ts`.** An empty string there is a detail that isn't known
  yet; the page renders a placeholder or omits it. Future work keeps this convention — no copy
  hardcoded into components.
- **Badge price: $40.** Confirmed, and not yet recorded in `src/content.ts` or shown anywhere on
  the site.
- **Registration:** will be a Google Form. The form does not exist yet; `registrationUrl` is empty
  and the Register control currently falls back to the `#details` anchor on the page. Any design
  must survive the live-link and no-link-yet states.
- **Copy is provisional.** Section copy and activity descriptions will be expanded and detailed
  out. Layouts must hold up as text grows, including per-activity descriptions longer than today's
  one-liners.
- **Undecided, do not invent:** attendee capacity, schedule or programming grid, tournament
  formats and prizes, named guests or teachers, organizer names and roles, sponsors, vendors,
  food, accessibility provisions on site, refund policy.

## Brand Commitments

The name "Midwest Trick Taking Con" is fixed. No required typeface or palette, and no prior
visual identity to preserve — design is free, and the current look in the repo is a starting point
rather than an identity to protect.

**A logo mark is in progress.** A "cherry die" mark is being made; `public/index.html` already
points the favicon, apple-touch-icon and both social preview images at
`/images/logos/die-without-stem/TC3-Cherry-Die.png`. That file and the rest of `public/images/`
are not in the repo yet, so those references are expected to 404 until the art lands. Do not
"fix" them by removing them, and do not substitute a different mark.

Voice, as written so far: plain, warm, unhurried, second-person where it helps, no exclamation
marks, no hype. The footer signs off "See you at the table." from "The Midwest Trick Taking Con
crew."

## Evidence on Hand

- Real: the dates, the venue address, the hotel name/rate/deadline/shuttle, the live Hilton room
  block link, the BGG geeklist URL, the $40 price.
- In progress, do not substitute or invent: the cherry die logo mark and the contents of
  `public/images/`.
- Does not exist and must not be fabricated: attendance numbers, testimonials, press coverage,
  photographs of the event, sponsor logos, past-year history of any kind. This is year one, run by
  a small crew.

## Product Principles

1. **The date and the place are the message.** Awareness is the goal; a visitor who leaves
   remembering only "trick-taking, Minneapolis, July 23–25 2027" has been served.
2. **Fluent, not exclusive.** Lead with real specifics — named games, real formats — because
   that is what earns the enthusiast's trust. Then give the newcomer a visible way in (teaching
   sessions, the borrowable library) instead of a glossary. Never make either one read the other's
   page.
3. **Year one is an asset, not a liability.** Small, first, volunteer-run — say it plainly rather
   than borrowing the scale of an established con.
4. **Every fact must be true today.** Undecided details stay absent or visibly provisional; the
   content file's empty-string convention is the mechanism.
5. **Two real logistics, honored.** Registration and the hotel block are the only actions worth
   asking for, and the hotel has a deadline that precedes the event.
