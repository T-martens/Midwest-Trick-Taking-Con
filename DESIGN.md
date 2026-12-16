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

<!-- impeccable:design-map -->
Name: Midwest Trick Taking Con
Colors: primary: ink oklch(25.1% 0.092 272); secondary: accent oklch(81% 0.078 230); tertiary: focus oklch(53% 0.17 252); neutral: paper oklch(97.9% 0.006 271); primary: ink-2 oklch(30.7% 0.095 267) (+7 more in the sidecar)
Fonts: Gabarito (display, headline, fact, title); Manrope (lead, body, label, button)
Spacing: 3xs 2px, 2xs 4px, xs 8px, sm 12px, md 16px, lg 24px, xl 40px, 2xl 64px, 3xl 96px, 4xl 144px
Radius: card 24px, control 16px, pill 999px, placeholder 3px
North Star: "The Dealt Hand"
Rules:
- The One Dealt Card Rule. Deep navy as a *surface* appears exactly once per screen — the Hero
- The Signal Blue Rule. Pale sky blue means "you can act here." It fills the primary button and
- The Three Paper Rule. Section backgrounds come from exactly three values (`paper`, `paper-2`,
- The Hero Exception. The hero, and only the hero, is exempt from the One Dealt Card, Signal
  Blue and Three Paper rules. It takes a navy ground, `--color-hero-ground`, with the mark tiled
  across it tone-on-tone at 10% as the surface the headline is set on, and `--color-hero-signal`
  for the fact panel's outline and labels. Both values are legal inside `.Hero` and nowhere else,
  and the mark's cyan at this scale is a mark colour, never a control. The tiling fades out over
  the last 160px so the navy meets the paper section below on a flat edge. Every section beneath
  the hero obeys the three rules unchanged.
- The Two Voice Rule. Gabarito 800 or Manrope 500/700.
- The Tabular Fact Rule. Every date, price, rate, and street number carries
- The Quiet Label Rule. Labels stay sentence case at 0.875rem.
- The Asymmetric Column Rule. Two-column sections never split 50/50.
- (+12 more)
Elevation:
- Card rest: 0 14px 32px -16px oklch(22% 0.06 268 / 0.5)
Don't:
- Don't drift toward a generic SaaS landing page: no gradient hero, no mesh or blurred-blob
- Don't drift toward a fantasy or medieval tavern: no parchment texture, no blackletter, no
- Don't drift toward big-con hype: no neon, no countdown timer, no exclamation marks, no
- Don't drift toward casino or Vegas card imagery: no red-and-black suit symbols, no chips,
- Don't add a third type family, an italic, or a weight between 500 and 700.
- Don't use uppercase, letter-spaced labels or eyebrow kickers anywhere.
- Don't lift anything on hover; `translateY(-2px)` is not in this vocabulary.
- Don't introduce a radius outside 24px / 16px / 999px (plus the placeholder's 3px), or a
- Don't use Pale Sky Blue as a background or a text color — it marks actions only.
- Don't add a second breakpoint to solve a component problem.
- Don't give a section its own copy of the rows rhythm or the 4/8 grid; change the shared class
- Don't fabricate imagery, photography, or illustration to fill space.
Map: assets/library/
Map: public/images/library/
Map: scripts/build-library-images.js
Map: src/content.ts
Map: public/index.html
Full: .impeccable/design-full.md (read a section when you need its detail)
