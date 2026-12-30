# Mobile menu

Below 960px the header shows a `Menu` button in place of the links. It opens a modal dialog
listing the five linked sections and Register. Choosing a section closes the dialog and jumps there.

## Sub-features

- `menu-open`: `Menu` opens the dialog, and the button reports `aria-expanded="true"`.
- `menu-jump`: a section link closes the dialog and scrolls to that section.
- `menu-close`: `Close` and the Escape key both close it, and `aria-expanded` returns to `false`.
- `menu-auto-close`: widening past 960px while it is open closes it, so the page is not left inert.
- `menu-fit`: at 320 wide nothing wraps or clips, and there is no double border or oversized gap.

## How to get to it (user POV)

- Choose `Menu` in the header on a phone-width screen.
- Close it with `Close`, Escape, or by choosing a section.

## Driving it with the built-in browser

Preconditions:

- Baseline from the README, with `resize_window` `preset: mobile`, then reload.

- **Closed layout.** Run `site.sh shot menu-closed-375 375 812` and `site.sh shot menu-closed-320 320 700`.
  The header shows the wordmark and `Menu` on one row with no wrapping.
- **Open.** `find` "Menu button" and click it. `javascript_tool`
  `[document.querySelector('dialog.Header-menu').open, document.querySelector('.Header-toggle').getAttribute('aria-expanded')]`
  returns `[true, "true"]`. `read_page` shows a dialog named `Menu` with a `Sections` nav holding
  About, Activities, Schedule, Travel and FAQ, plus `Register` and `Close`.
- **Jump.** Click `Schedule` in the `Sections` nav. The dialog's `open` is `false`, the hash is
  `#schedule`, and the Schedule heading's top is non-negative and no lower than the header's
  bottom edge.
- **Close.** Reopen, then click `Close`, and separately reopen and press `Escape`. Both leave
  `open` false and `aria-expanded` `"false"`.
- **Auto-close.** Reopen, then `resize_window` `width: 1280, height: 800`. `open` becomes `false`
  and the `Main` nav is visible.
- **Fit.** At 320 wide with the menu open, `javascript_tool` reports `document.documentElement.scrollWidth <= innerWidth`
  and every `.Header-menuLink` has one line (its height is less than twice its line-height).
- **Proof.** Write every result above to `.verify/evidence/mobile-menu.txt`, one line per action.

## Gotchas

- Headless `shot` cannot open the dialog. The open state is proven by the `.txt` record, not a PNG.
- The modal makes the rest of the page inert. A click on a section heading behind it does nothing. That is expected.
- `aria-expanded` updates on the dialog's `toggle` event, a moment after the click. Read it right
  away and it still says `"false"`. Wait about 400ms in the same `javascript_tool` call
  (`await new Promise(r => setTimeout(r, 400))`) before treating it as a bug.
- Before the auto-close step, confirm `open` is `true`. Otherwise a closed result proves nothing.
- The `Close` button sits exactly where `Menu` was, so a click by coordinate hits whichever is on top. Click by `ref`.
- At 320 wide the wordmark wraps to two lines, in both the header and the menu bar. It was seen
  on 2026-12-17 and the owner has not ruled on it yet. Report it, don't fail the run for it.
