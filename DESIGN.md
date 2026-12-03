---
name: Midwest Trick Taking Con
description: Off-white paper, a hand of cards dealt onto it, Minnesota-flag blues and hairline rules.
colors:
  paper: "oklch(97.9% 0.006 271)"
  paper-2: "oklch(95.3% 0.011 252)"
  paper-3: "oklch(88% 0.055 232)"
  ink: "oklch(25.1% 0.092 272)"
  ink-2: "oklch(30.7% 0.095 267)"
  muted: "oklch(46.2% 0.055 266)"
  rule: "oklch(74% 0.045 245)"
  accent: "oklch(81% 0.078 230)"
  accent-2: "oklch(72% 0.095 235)"
  accent-ink: "oklch(25.1% 0.092 272)"
  focus: "oklch(53% 0.17 252)"
  card: "oklch(25.1% 0.092 272)"
  card-ink: "oklch(99% 0.005 250)"
  error: "oklch(52% 0.19 27)"
  success: "oklch(50% 0.12 150)"
typography:
  display:
    fontFamily: "Gabarito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5vw + 1rem, 5.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Gabarito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 2.5vw + 1rem, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  fact:
    fontFamily: "Gabarito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.441rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
    fontFeature: "lining-nums tabular-nums"
  title:
    fontFamily: "Gabarito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 0.35vw + 1rem, 1.375rem)"
    fontWeight: 500
    lineHeight: 1.45
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.55
  button:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.25
rounded:
  card: "24px"
  control: "16px"
  pill: "999px"
  placeholder: "3px"
spacing:
  3xs: "2px"
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
  4xl: "144px"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "48px"
  button-hover:
    backgroundColor: "{colors.paper-2}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-2}"
  button-oncard:
    backgroundColor: "transparent"
    textColor: "{colors.card-ink}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "48px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-ink}"
    rounded: "{rounded.card}"
    padding: "40px"
  card-behind:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.card}"
  link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  nav-link-hover:
    backgroundColor: "{colors.paper-2}"
  placeholder-fill:
    textColor: "{colors.muted}"
    rounded: "{rounded.placeholder}"
    padding: "0 0.25em"
---

# Design System: Midwest Trick Taking Con

## Overview

**Creative North Star: "The Dealt Hand"**

Facts arrive as cards dealt onto a table. The page is pale, cool, almost empty paper; onto it the
system lays down a hand of cards — two tinted backs fanned behind a single deep navy face that
carries what a traveller needs: when, where, and what it costs, in numerals large enough to read
across a room. Every section after it deals another hand: a ruled list of activities, a ruled list
of travel facts. Nothing floats, nothing glows, nothing is decorated. The composition is the
content, placed.

The register is restrained and plainspoken, which is what makes the one navy card land. Type does
the work: two families, one heavy display weight for anything factual or numeric, one calm body
weight for anything read in sentences. Color does almost nothing — a pale sky blue appears only
where the visitor is meant to act. Depth is tonal, not cast: sections step through three tints of
paper, and lists separate with hairlines rather than boxes. The palette is the Minnesota state
flag's navy and light blue, which is why the site reads as a place before it reads as a genre.

This system currently carries **no imagery**: no event photographs, no illustrations, no
card-suit graphics. A logo mark (the "cherry die") is in progress and already referenced by the
favicon and social previews, so identity art is coming — but nothing should be invented to stand in
for it meanwhile. The dealt hand in the hero and the navy card at its face are the visual interest.
Anything added in place of a photo must be type, rule, or surface, and when the mark arrives it
enters as identity, not as decoration sprinkled through the page.

**Key Characteristics:**

- Off-white cool paper page; deep navy reserved almost entirely for one card and for text
- Two type families only: Gabarito 800 for display and facts, Manrope 500/700 for prose and labels
- Tabular lining numerals everywhere a date, rate, or address appears
- Hairline rules instead of boxes; asymmetric two-column sections, never 50/50
- A single soft shadow, spent entirely on the one navy card
- One breakpoint (60rem); everything below it is a single column
- Generous vertical silence between sections (120px desktop minimum)

## Colors

A cool, low-chroma palette lifted from the Minnesota state flag: one deep navy carrying nearly all
the weight, one pale sky blue as the only signal, and three tints of off-white doing all the
spatial work.

### Primary

- **Deep Flag Navy** (`ink`, `card`, `accent-ink`): The page's text color and the system's only dark
  surface. As ink it sets every heading, every fact, and every numeral. As a surface it appears on
  the Hero fact card and nowhere else. Also the text color printed on the pale blue primary button,
  so the accent never needs white type.
- **Shifted Navy** (`ink-2`): A marginally lighter, marginally warmer navy held in reserve for a
  second ink weight. Currently unused in components; keep it for a secondary ink need rather than
  introducing a grey.

### Secondary

- **Pale Sky Blue** (`accent`): The action color. It fills the primary Register button and tints the
  underline of inline text links ("Get directions", the game library) on hover. It is never a
  section background and never body text.
- **Deeper Sky Blue** (`accent-2`): The pressed/hover state of the pale blue — the only place the
  accent darkens.

### Neutral

- **Cool Off-White** (`paper`): The page. Also the sticky header's background, so the header
  disappears into the page and is held only by its hairline bottom rule.
- **Tinted Off-White** (`paper-2`): The second surface step. Backgrounds the About section, the
  rearmost card in the hero's dealt hand, and the hover state of outline buttons and nav links.
- **Soft Blue-Grey** (`paper-3`): The third and deepest paper step, noticeably blue. Backgrounds the
  Travel section and the middle card of the dealt hand. On the page it signals "this part is
  logistics" without a border or a heading change.
- **Muted Blue-Grey** (`muted`): Secondary prose — the hero lead, activity descriptions, the travel
  blurb, row labels, and placeholder text. Never used for a heading.
- **Overcast Rule** (`rule`): Hairline dividers between list rows, the outline on the fanned cards,
  and the line under the sticky header. This is the system's box substitute.
- **Near-White** (`card-ink`): Text on the navy card, and the color its focus rings switch to.

### Utility

- **Focus Blue** (`focus`): The global `:focus-visible` outline, 2px with a 2px offset. Deliberately
  more saturated than the accent so it reads as system chrome, not decoration. Its lightness is set
  by the deepest paper it must survive: it clears 3:1 against `paper-3`, the Travel band, which is
  the binding case.
- **Error Red** (`error`) / **Success Green** (`success`): Declared, unused. No form exists yet.

### Named Rules

**The One Dealt Card Rule.** Deep navy as a *surface* appears exactly once per screen — the Hero
fact card. The cards fanned behind it are paper tints, not navy. Sections differentiate themselves
with paper tints, never by going dark. A second navy block on the page breaks the metaphor and the
hierarchy at the same time.

**The Signal Blue Rule.** Pale sky blue means "you can act here." It fills the primary button and
tints text-link underlines on hover. It is never a background, never a heading color, never body text, and
never decorative.

**The Three Paper Rule.** Section backgrounds come from exactly three values (`paper`, `paper-2`,
`paper-3`) in that order of depth. Need a fourth surface? Reuse one, or use a rule.

## Typography

**Display Font:** Gabarito, weight 800 only (fallback `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Manrope, weights 500 and 700 only (same fallback stack)
**Label/Mono Font:** none — labels are Manrope 700 at 0.875rem

**Character:** Gabarito at 800 is wide, geometric, and slightly jovial; tightened to -0.025em it
reads as confident signage rather than a headline. Manrope beneath it is neutral, generously
spaced, and recedes. The pairing is friendly without being cute — exactly the register of an event
run by enthusiasts rather than a company. `font-synthesis: none` is set on both the body and the
headings, and `body` declares weight 500 explicitly, so no weight is ever faked or inherited at 400.

### Hierarchy

- **Display** (Gabarito 800, `clamp(2.75rem, 5vw + 1rem, 5.25rem)`, lh 1.05, -0.025em): The h1 only.
  Capped at 20ch, hero-capped tighter at 14ch so it breaks into a stack of short lines.
- **Headline** (Gabarito 800, `clamp(2rem, 2.5vw + 1rem, 3.5rem)`, lh 1.05): Section h2s. Capped at
  30ch and `text-wrap: balance`.
- **Fact** (Gabarito 800, 2.441rem, lh 1.05, tabular): Display type used as data, which is the
  system's signature move. It appears on the navy card (the date, the street, the badge price) and
  on exactly one row elsewhere: the hotel's book-by date, which is the only fact on the page with a
  deadline before the event.
- **Title** (Gabarito 800, `clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem)`, lh 1.2): The h3 default,
  capped at 40ch. It sets the values in the Travel rows. Activity titles deliberately override it
  upward to 2.441rem at lh 1 so the list reads as a set of announcements rather than subheads.
- **Lead** (Manrope 500, `clamp(1.125rem, 0.35vw + 1rem, 1.375rem)`, lh 1.45, max 52ch): One
  sentence under a heading. Always `muted`, never `ink`.
- **Body** (Manrope 500, 1rem, lh 1.55, max 65ch on unclassed paragraphs): Everything read in
  sentences. `text-wrap: pretty`. Prose that sits in a layout column is capped at **58ch**, not
  65ch: `ch` measures the "0" glyph, so 65ch renders about 87 characters in Manrope. 58ch holds the
  rendered measure under 80 at every width. The cap lives on `.About-paragraph` and `.Rows-item p`.
- **Label** (Manrope 700, 0.875rem): Definition-list terms — "When", "Where", "Block rate", "Book
  by" — and nav links. Sentence case, **not** uppercase and **not** letter-spaced.

### Named Rules

**The Two Voice Rule.** Gabarito 800 or Manrope 500/700. There is no third family, no italic, and
no weight between 500 and 700. A new typographic need is answered with size and color, not a new face.

**The Tabular Fact Rule.** Every date, price, rate, and street number carries
`font-variant-numeric: lining-nums tabular-nums`. Numerals in this system are data and must align.

**The Quiet Label Rule.** Labels stay sentence case at 0.875rem. No uppercase eyebrows, no tracked-out
micro-caps, no all-caps section kickers anywhere in this system.

## Layout

A single centered container at 1440px max with a 64px gutter, collapsing to 24px below 60rem and
16px below 40rem. One breakpoint does all the responsive work: the `--md` custom media query at
60rem. Below it, every section is a single column; above it, each section picks an asymmetric
two-column split.

The splits are deliberate and never equal: the Hero runs 6/5, and every section below it runs 4/8,
heading left and content right. Each uses `minmax(0, Nfr)` so long words can't blow out a track.
About, Activities and Travel take that geometry from one shared `.SectionSplit` class, so their
content columns begin on the same vertical line all the way down the page. The Hero keeps its own
ratio and a wider gap because it is the one composition that is text beside an object rather than
a heading beside its content.

Vertical rhythm is carried by section-gap tokens rather than per-section padding: every section
below the hero takes 120px top and bottom on desktop, stepping down to 80px below 60rem and 56px
below 40rem. Within a section, spacing comes from the 2px–144px scale, with 64px (`2xl`) as the
standard gap between a heading block and its content and 24px (`lg`) as the standard gap inside one.

The Hero claims `100dvh - 72px` (the full viewport minus the sticky header) above 60rem, and
collapses to simple block padding below it.

The sticky header stays one 72px row at every width, so `scroll-padding-top` is a single 96px.
Above 60rem it carries the wordmark on the left and the three section links plus Register on the
right. Below 60rem that whole group is replaced by one Menu button, which opens a full-screen
`<dialog>` holding the same three links as ruled display-scale rows with Register beneath them.
A native `<dialog>` is used rather than a styled overlay because it supplies Escape, the focus
trap and page inertness; a `matchMedia` listener closes it on the way past 60rem, since CSS alone
would hide it while leaving the page inert.

### Named Rules

**The Asymmetric Column Rule.** Two-column sections never split 50/50. Pick a 6/5, 7/5, 5/7, or 4/8
ratio so the eye has a dominant side. Two sections may share a ratio when they share a pattern —
every section below the hero runs 4/8 so their content aligns — but a ratio is never chosen at
random, and a lone section on its own ratio needs a reason.

**The One Breakpoint Rule.** 60rem is the only breakpoint for layout changes. If a component needs a
second one, the component is too complicated. The one allowed exception is 40rem, where global
spacing tokens (gutter and section gaps) step down; nothing changes layout there.

**The Silence Rule.** Between sections, 120px minimum on desktop. The emptiness is what makes a
five-section page feel considered rather than thin.

## Elevation & Depth

This system is essentially flat. Depth is tonal: the page steps through three off-white tints to
separate sections, and lists are divided by 1px hairlines rather than cards, boxes, or shadows.

There is exactly one shadow token, and it belongs to exactly one element. `--shadow-card`
(`0 14px 32px -16px oklch(22% 0.06 268 / 0.5)`) is a soft, tinted, downward-offset shadow with a
negative spread — it reads as a card resting on a table rather than a panel hovering over a UI. Its
color is a navy, not black, so it tints the paper rather than greying it.

The cards fanned behind the hero card are the test case for this rule and they pass it: they carry a
hairline outline and a paper tint, and no shadow at all. Only the face of the hand is lifted.

### Shadow Vocabulary

- **Card rest** (`box-shadow: 0 14px 32px -16px oklch(22% 0.06 268 / 0.5)`): The Hero fact card at
  rest. Not a hover state, not a focus state, not available to other components.

### Named Rules

**The Flat Paper Rule.** Surfaces don't cast shadows. Separation comes from paper tint and hairline
rule. The one exception is the dealt card, and it is an exception by design — the shadow is what
makes it read as a physical object on the page.

**The No Lift Rule.** Nothing rises on hover. Hover changes background tint or underline color;
press scales down slightly. There is no `translateY(-2px)` in this system.

## Shapes

Soft rectangles throughout, at three fixed radii: 24px for the card, 16px for controls, and a full
999px pill for nav links. The ratio matters — controls are visibly softer than a typical 8px button
but still clearly rectangular, while the one pill shape marks navigation as a different class of
thing from the buttons beside it.

Borders come in two weights and do two different jobs. The hairline (1px, `rule`) is a divider: it
separates list rows, outlines the fanned cards, and pins the sticky header to the page. The bar
(2px) is a boundary: it draws outline button borders, thickens inline text-link underlines, and
splits the navy card's actions from its facts using a 15% mix of the card's own ink rather than a
fixed color.

Rotation enters in exactly one place. The two cards behind the hero card are turned a few degrees
about their bottom edge, the way a held hand fans; below 60rem they square up into a plain offset
stack, because a rotated peek scales with card height and the stacked card is a different shape.

One non-rectangular form exists: the dashed placeholder (`Hotel-fill`), a 1px dashed border at 3px
radius around to-be-announced text. Its sharp small radius is intentional — it must not look like a
finished control.

### Named Rules

**The Three Radii Rule.** 24px card, 16px control, 999px nav pill. No other radius enters the
system, and nothing is a perfect circle. The single named exception is the dashed placeholder's
3px, which exists precisely so it does not look like one of the three.

**The Hairline Divides, The Bar Bounds Rule.** 1px rules separate content; 2px rules enclose or
emphasize it. Never use a 1px border to outline a control or a 2px rule between list items.

## Components

### Buttons

- **Shape:** Softened rectangle (16px radius), 48px minimum height, 24px horizontal padding,
  `white-space: nowrap`, laid out as `inline-flex` so icons and text would center automatically.
- **Type:** Manrope 700 at 1rem, line-height 1.25. Not uppercase, not tracked.
- **Outline (default):** Transparent fill, 2px Deep Flag Navy border, navy text. The workhorse —
  the header's Register, Travel's Reserve a room, the footer's Add to calendar.
- **Primary:** Pale Sky Blue fill, matching Pale Sky Blue border, Deep Flag Navy text. Used once per
  page, on the single most important action.
- **On-card:** Transparent fill with a Near-White border and text, for use on the navy card. Its
  hover is an 8% mix of its own ink into transparent, so it never introduces a new color.
- **Hover:** Outline fills with Tinted Off-White; primary deepens to Deeper Sky Blue (border and
  fill together); on-card gains its faint ink wash. 120ms, `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Active:** `transform: scale(0.97)` on every variant — a press, not a lift.
- **Focus:** The global 2px Focus Blue ring at 2px offset, switching to Near-White inside the card.

### Inline Text Link (`.Link`)

One shared class, used by the activities list, the Travel directions link, and the footer's contact
address. Manrope 700 at the surrounding size, underlined by default at 2px with the text's own
color, the underline turning Pale Sky Blue on hover over 220ms. It never becomes a button and never
loses its underline. When it sits inside a row whose values are Gabarito, it resets to the body face
at body size so it reads as a link rather than another value.

### Cards / Containers

- **Corner Style:** 24px, the system's largest radius.
- **Background:** Deep Flag Navy with Near-White text — the only inverted surface in the system.
- **Shadow Strategy:** The sole holder of `--shadow-card` (see Elevation & Depth).
- **Border:** None. Its own internal 2px divider (15% Near-White into transparent) separates the
  fact list from the action row.
- **Internal Padding:** 40px (`xl`) on all sides.

### Navigation

- **Style:** A sticky, edge-aligned bar on the page's own background color, 72px minimum height,
  held to the page by a single hairline bottom rule. Wordmark left (Gabarito 800 at 1.25rem),
  links and the Register button right.
- **Links:** Manrope 700 at 0.875rem in a 999px pill with 8px/16px padding and a 44px minimum
  height, no underline. Hover fills the pill with Tinted Off-White over 220ms.
- **Mobile:** Section links are hidden below 60rem; only the wordmark and the Register button remain.
  This is a deliberate shortcut for a five-section page — a real menu is owed if sections grow.

### The Dealt Hand (signature)

The hero's fact card is the face of a hand, not a lone panel. Two cards sit behind it as
pseudo-elements on a `.Hero-hand` wrapper: `paper-2` furthest back, `paper-3` in the middle, each
with a hairline outline, the card radius, and no shadow. Above 60rem they rotate -7° and -3.5°
about their bottom edge; below it they square up to a plain offset stack (-10px/-18px and
-5px/-9px) so the peek stays constant whatever shape the card takes, and inset so the fan never
crosses the gutter. They are decoration in the strict sense — pseudo-elements, never in the
accessibility tree — and they are the system's one sanctioned reference to a deck of cards.

### Ruled Rows (signature)

The system's primary content pattern, used for both the activities list and the travel facts, and
owned by one shared pair of classes (`.Rows`, `.Rows-item`) so the two can never drift apart. A grid
row with a 1px top rule, 40px vertical padding, and no rule on the first child. Above 60rem it
splits into two top-aligned columns: 2fr/5fr for labels and values, 1fr/1fr for title and
description. Columns align to their tops, not their baselines, because a label and a two-line
display value have no shared first baseline worth aligning to. Labels are Manrope 700 at 0.875rem in Muted Blue-Grey; values are Gabarito 800. This is
how the system presents any set of facts — not a table, not cards.

The row pair sits inside `.SectionSplit`, a 4/8 grid that puts the section heading on the left and
the rows on the right, shared so every section built from rows aligns with every other.

### Placeholder Fill (signature)

A dashed inline chip (`Hotel-fill`) wrapping any fact that doesn't exist yet: 1px dashed 70%-muted
border, 3px radius, Muted Blue-Grey Manrope 500 text, 0.25em horizontal padding. It is rendered
automatically wherever a content value is an empty string. **This is a load-bearing part of the
system**, not a dev artifact: it lets the page ship honestly before every detail is confirmed.

### Inputs / Fields

None exist. Registration is an external Google Form. If a field is ever needed, derive it from the
button: 16px radius, 48px height, 2px navy border, Focus Blue ring.

## Do's and Don'ts

### Do:

- **Do** keep the navy card the only dark surface on a screen, and keep its shadow to itself.
- **Do** reach for a hairline rule and a paper tint before reaching for a box, a border, or a shadow.
- **Do** set every date, rate, and street number in Gabarito 800 with tabular lining numerals.
- **Do** build any new list of facts from `.Rows` / `.Rows-item` inside `.SectionSplit`, so it
  inherits the rhythm and lines up with the lists already on the page.
- **Do** split two-column sections asymmetrically (6/5, 7/5, 5/7, 4/8) with `minmax(0, Nfr)` tracks.
- **Do** hold 120px or more of vertical space between sections on desktop.
- **Do** wrap any unconfirmed fact in the dashed placeholder rather than inventing a value or hiding
  the row.
- **Do** keep all copy and links in `src/content.ts`, where an empty string is a known gap.
- **Do** answer a new typographic need with size, color, or weight from the existing two families.
- **Do** check a new focus-ring or hairline color against `paper-3`, the deepest band, not against
  the page.

### Don't:

- **Don't** drift toward a **generic SaaS landing page**: no gradient hero, no mesh or blurred-blob
  background, no three-up feature cards with icons, no "Get started free" button, no floating
  testimonial, no logo wall.
- **Don't** drift toward a **fantasy or medieval tavern**: no parchment texture, no blackletter, no
  wax seals, no card-suit filigree, no gold foil.
- **Don't** drift toward **big-con hype**: no neon, no countdown timer, no exclamation marks, no
  dense badge art, no crowded sponsor grid. The scale being implied must be the scale that exists.
- **Don't** drift toward **casino or Vegas card imagery**: no red-and-black suit symbols, no chips,
  no green baize with gold trim, no playing-card face art as decoration. The dealt hand in the hero
  is the whole of this system's card reference, and it is made of blank tinted rectangles; a deck is
  evoked by the gesture of dealing, never by a pip.
- **Don't** add a third type family, an italic, or a weight between 500 and 700.
- **Don't** use uppercase, letter-spaced labels or eyebrow kickers anywhere.
- **Don't** lift anything on hover; `translateY(-2px)` is not in this vocabulary.
- **Don't** introduce a radius outside 24px / 16px / 999px (plus the placeholder's 3px), or a
  perfect circle.
- **Don't** use Pale Sky Blue as a background or a text color — it marks actions only.
- **Don't** add a second breakpoint to solve a component problem.
- **Don't** give a section its own copy of the rows rhythm or the 4/8 grid; change the shared class
  or you will reintroduce the density drift these classes were extracted to end.
- **Don't** fabricate imagery, photography, or illustration to fill space. There are no event
  photos, and the logo mark is still being made; type and surface carry the page until real art
  exists. Don't substitute a placeholder mark for the cherry die, and don't strip the image
  references in `public/index.html` because the files 404 — the art is in flight.
