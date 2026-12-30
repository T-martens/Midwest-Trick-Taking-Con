---
name: verify-site
description: Drive the Midwest Trick Taking Con website (React single page) in a real browser the way a visitor does, and capture proof. Use before reporting a UI, layout, copy or link change done, or when asked to verify, prove or check the site at desktop or mobile width.
---

# Verify the convention site

The site is one page: header nav, hero, About, Activities, Schedule, Travel (hotel), FAQ,
Sponsors, footer. A visitor reads, jumps between sections from the header, opens the mobile menu,
follows Register, and downloads a calendar file. Nothing is stored server side, so proof is what the page shows and
what its links point at.

Two tools do the driving:

- `scripts/site.sh` starts a private dev server, checks it, takes headless Chrome screenshots to
  disk, and stops it.
- The built-in browser (`mcp__Claude_Browser__*` tools) clicks, resizes and reads the page.

## Launch

```bash
bash .claude/skills/verify-site/scripts/site.sh launch
```

This starts `webpack serve` on port 3100 (override with `VERIFY_PORT`), separate from the
owner's own dev server on 3000. It is ready when it prints `ready: http://localhost:3100`. That
happens only after webpack logs `compiled successfully`, so the bundle is built. The server
hot-reloads source edits. Never drive port 3000: it belongs to the owner's session.

## Doctor

```bash
bash .claude/skills/verify-site/scripts/site.sh doctor
```

Read-only. It checks four things: the process we started is alive, port 3100 belongs to that
process, the page serves `#root`, and the JS bundle loads. It also prints the git revision and
whether there are uncommitted edits. Run it first, and again whenever something looks off. If it
prints `doctor: unhealthy`, fix that before driving.

## Drive

Open `http://localhost:3100` in the built-in browser (`navigate`). Then:

- **Widths.** Use `resize_window` with `width: 1280, height: 800` for desktop and `preset: mobile`
  (375x812) for mobile. Check 320 wide too (`width: 320, height: 700`): CLAUDE.md asks that nothing
  wraps or clips there. The site's only breakpoint is 60rem (960px). Reload after switching widths,
  and finish with `preset: desktop`.
- **Handles.** Find elements by accessible name with `find` or `read_page`, then click by `ref`.
  `find` matches text on the element's line, so search for the name alone (`Close`, not `Close button`).
  Stable names are the `Main` nav (desktop links), the `Menu` button, the `Menu` dialog, the
  `Sections` nav in that dialog, `Close`, `Register`, `Book the hotel` and `Add to calendar`.
  Section ids are `#top`, `#about`, `#activities`, `#schedule`, `#travel`, `#faq` and
  `#sponsors` (Sponsors has no nav link).
- **State checks.** Use `javascript_tool` for facts a screenshot can't prove, such as
  `document.querySelector('dialog.Header-menu').open`, `location.hash`, `scrollY`, or an
  element's `getBoundingClientRect()`.

Recipes for each feature are in `features/` (start at `features/README.md`).

## Evidence

Everything goes in `.verify/evidence/` (gitignored). `stop` never removes it.

- **Static layout.** Run `bash .claude/skills/verify-site/scripts/site.sh shot <feature>-<width> <w> <h> [#anchor]`.
  It writes `<name>.png` from a fresh headless Chrome at that exact viewport. Headless Chrome
  won't lay out a window narrower than about 500px, so the script renders the page in an iframe
  of the exact size and crops the image back. Don't "simplify" that away: a bare `--window-size=320,…`
  shot shows the desktop-ish layout cut off and looks like a site bug.
- **Interaction state** (an open menu, a scroll position). Write the `javascript_tool` or `read_page`
  output to `.verify/evidence/<feature>.txt` with the action that produced it. Browser pane
  screenshots stay in the session and are not saved to disk, so the text record is the proof.
- **Proof standards.** Drive the real user path: click the link, don't set `location.hash`. Record
  both the action and the resulting state. Check what a link actually points at (`href`, `target`,
  the decoded `.ics`), not just that a button is visible. There are no mocks, because the site has
  no backend.

## Cleanup

```bash
bash .claude/skills/verify-site/scripts/site.sh stop
```

This kills only the pid that `launch` recorded, and removes `.verify/run/` (log and Chrome
profile). Evidence stays. Reset the browser pane with `resize_window` `preset: desktop`.

## Known placeholders (not failures)

- `public/images/` logo and favicon files are placeholders. Their 404s are expected.
- `content.registrationUrl` is empty, so every Register link points at `#about`.
- Hotel name, rate and contact email may show "to be announced" text.
