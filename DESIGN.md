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
  card: "oklch(100% 0 0)"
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
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "40px"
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

<!-- impeccable:design-map -->
Name: Midwest Trick Taking Con
Colors: primary: ink oklch(25.1% 0.092 272); secondary: accent oklch(81% 0.078 230); tertiary: focus oklch(53% 0.17 252); neutral: paper oklch(97.9% 0.006 271); primary: ink-2 oklch(30.7% 0.095 267) (+10 more in the frontmatter)
Fonts: Gabarito (display, headline, fact, title); Manrope (lead, body, label, button)
Spacing: 3xs 2px, 2xs 4px, xs 8px, sm 12px, md 16px, lg 24px, xl 40px, 2xl 64px, 3xl 96px, 4xl 144px
Radius: card 24px, control 16px, pill 999px, placeholder 3px
North Star: "The Dealt Hand"
Rules:
- The One Dealt Card Rule. Deep navy as a *surface* belongs to the hero and appears nowhere below
  it. Sections differentiate themselves with paper tints, never by going dark. A second navy block
  on the page breaks the hierarchy.
- The Signal Blue Rule. Pale sky blue means "you can act here." It fills the primary button and
  tints text-link underlines on hover. It is never a background, never a heading color, never body
  text, and never decorative.
- The Three Paper Rule. Section backgrounds come from exactly three values (`paper`, `paper-2`,
  `paper-3`) in that order of depth. Need a fourth surface? Reuse one, or use a rule.
- The Hero Exception. The hero, and only the hero, is exempt from the One Dealt Card, Signal Blue
  and Three Paper rules. It takes a navy ground, `--color-hero-ground`, with the mark tiled across
  it tone-on-tone at 10% as the surface the headline is set on, and `--color-hero-signal` for the
  fact panel's outline; the panel itself is solid white with ink text. Both values are legal inside
  `.Hero` and nowhere else, and the mark's cyan at this scale is a mark colour, never a control. The
  tiling fades out over the last 160px so the navy meets the paper section below on a flat edge.
  Every section beneath the hero obeys the three rules unchanged.
- The Two Voice Rule. Gabarito 800 or Manrope 500/700. There is no third family, no italic, and no
  weight between 500 and 700. A new typographic need is answered with size and color, not a new
  face.
- The Tabular Fact Rule. Every date, price, rate, and street number carries `font-variant-numeric:
  lining-nums tabular-nums`. Numerals in this system are data and must align.
- The Quiet Label Rule. Labels stay sentence case at 0.875rem. No uppercase eyebrows, no tracked-out
  micro-caps, no all-caps section kickers anywhere in this system.
- The Asymmetric Column Rule. Two-column sections never split 50/50. Pick a 6/5, 7/5, 5/7, or 4/8
  ratio so the eye has a dominant side. Two sections may share a ratio when they share a pattern —
  About, Activities, Schedule, Travel, FAQ and Sponsors all run 4/8 so their content aligns — but a
  ratio is never chosen at random, and a lone section on its own ratio needs a reason.
- The One Breakpoint Rule. 60rem is the only breakpoint for layout changes. If a component needs a
  second one, the component is too complicated. The one allowed exception is 40rem, where global
  spacing tokens (gutter and section gaps) step down; nothing changes layout there.
- The Silence Rule. Between sections, 120px minimum on desktop. The emptiness is what makes a
  five-section page feel considered rather than thin.
- The Flat Paper Rule. Surfaces don't cast shadows. Separation comes from paper tint and hairline
  rule.
- The No Lift Rule. Nothing rises on hover. Hover changes background tint or underline color; press
  scales down slightly. There is no `translateY(-2px)` in this system.
- The Three Radii Rule. 24px card, 16px control, 999px nav pill. No other radius enters the system,
  and nothing is a perfect circle. The single named exception is the dashed placeholder's 3px, which
  exists precisely so it does not look like one of the three.
- The Hairline Divides, The Bar Bounds Rule. 1px rules separate content; 2px rules enclose or
  emphasize it. Never use a 1px border to outline a control or a 2px rule between list items.
- The Evidence Only Rule. A photograph earns its place by proving a factual claim the page makes.
  Mood shots, stock imagery, and texture do not enter. When in doubt, ask what sentence the photo is
  the proof of; if there isn't one, cut it.
- The Photo Is A Surface Rule. 24px radius, 1px hairline outline, Paper-2 placeholder tint, no
  shadow, no rotation, no hover lift. The radius steps down with the image: below roughly 120px wide
  the card radius is over a third of the width and reads as a pill, so a small image takes the 16px
  control radius instead. The Three Radii Rule sets which radii exist, not which one every element
  takes.
- The One Proof Rule. One photograph per claim. A second shot of the same subject adds bytes and
  subtracts force; if the first image did not prove it, a thumbnail strip will not either.
- The Shipped Derivative Rule. Full-resolution originals live in `assets/library/` and are never
  built or served. Only the width-suffixed WebP derivatives in `public/images/library/` ship — 800,
  1200 and 1600 — built by `scripts/build-library-images.js` (sharp, quality 72) and committed, so a
  fresh clone needs no image toolchain. Every photograph carries a `srcset`, a `sizes`, intrinsic
  `width`/`height`, `loading="lazy"` and `decoding="async"`. An image without an intrinsic size is a
  layout shift waiting to happen.
- The Honest Sizes Rule. A `sizes` value states the width the image actually renders at, derived
  from the layout, not a round number that looks close. The media cell is the SectionSplit's 8/12
  column, so the photograph declares `calc(66.7vw - 107px)` above `--md`, flat at 54rem once the
  1440px container cap bites. An overstated `sizes` silently downloads the next candidate up: when
  this one claimed a flat 48rem, a 1000px viewport pulled 195 KB where 53 KB was correct. Only
  generate a derivative width some `sizes` value can actually select.
- The Real Alt Rule. Every library photograph carries alt text describing what is actually in the
  frame. These images are informative, not decorative; `alt=""` is wrong for all of them.
Elevation:
- None. No surface casts a shadow.
Don't:
- Don't drift toward a generic SaaS landing page: no gradient hero, no mesh or blurred-blob
  background, no three-up feature cards with icons, no "Get started free" button, no floating
  testimonial, no logo wall.
- Don't drift toward a fantasy or medieval tavern: no parchment texture, no blackletter, no wax
  seals, no card-suit filigree, no gold foil.
- Don't drift toward big-con hype: no neon, no countdown timer, no exclamation marks, no dense badge
  art, no crowded sponsor grid. The scale being implied must be the scale that exists.
- Don't drift toward casino or Vegas card imagery: no red-and-black suit symbols, no chips, no green
  baize with gold trim, no playing-card face art as decoration. The fanned-cards logo mark is the
  whole of this system's card reference.
- Don't add a third type family, an italic, or a weight between 500 and 700.
- Don't use uppercase, letter-spaced labels or eyebrow kickers anywhere.
- Don't lift anything on hover; `translateY(-2px)` is not in this vocabulary.
- Don't introduce a radius outside 24px / 16px / 999px (plus the placeholder's 3px), or a perfect
  circle.
- Don't use Pale Sky Blue as a background or a text color — it marks actions only.
- Don't add a second breakpoint to solve a component problem.
- Don't give a section its own copy of the rows rhythm or the 4/8 grid; change the shared class or
  you will reintroduce the density drift these classes were extracted to end.
- Don't fabricate imagery, photography, or illustration to fill space. The library photograph is
  admissible because it is real; type and surface carry the rest of the page until real art exists.
Map: assets/library/
Map: public/images/library/
Map: scripts/build-library-images.js
Map: src/content.ts
Map: public/index.html
Full: .impeccable/design-full.md (local only, and it predates the navy hero; this file wins where they differ)
