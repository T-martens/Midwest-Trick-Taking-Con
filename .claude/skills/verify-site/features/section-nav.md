# Section navigation

On desktop the sticky header shows the wordmark on the left and five section links plus Register
on the right. Choosing a link scrolls that section into view below the header.

## Sub-features

- `nav-layout`: wordmark left, links right-aligned on one row, at 1280 wide.
- `nav-jump`: each of About, Activities, Schedule, Travel and FAQ scrolls its section to the top.
- `nav-top`: the wordmark returns to the top of the page.
- `nav-skip`: the first Tab reveals `Skip to content`, which moves focus to `#main`.

## How to get to it (user POV)

- Choose a link in the `Main` navigation at desktop width.
- Choose the wordmark (`Midwest Trick Taking Con, back to top`).
- Press Tab once on a fresh load, then Enter.

## Driving it with the built-in browser

Preconditions:

- Baseline from the README, with the window at `width: 1280, height: 800`.

- **Layout.** Run `site.sh shot nav-layout-1280 1280 800`. The PNG shows the wordmark at the left
  and About, Activities, Schedule, Travel, FAQ and Register on the right, on one row.
- **Jump.** For each link, `find` "Main navigation <label>" and click its ref. `javascript_tool`
  `[location.hash, Math.round(document.querySelector(location.hash).getBoundingClientRect().top)]`
  gives the hash, and a top that is non-negative and no more than the header height (the heading is
  not hidden under the sticky header).
- **Top.** Click the wordmark. `scrollY` reads `0` and the hash is `#top`.
- **Skip link.** Reload, press `Tab`. `document.activeElement.textContent` is `Skip to content`.
  Press `Enter`. `document.activeElement.id` is `main`.
- **Proof.** Write the four jump results, the top result and the skip-link result to
  `.verify/evidence/section-nav.txt`.

## Gotchas

- Below 960px the `Main` nav is hidden and the `Menu` button replaces it. Use the mobile menu recipe there.
- Smooth scrolling finishes after the click returns. Wait about a second before reading `getBoundingClientRect`.
- The header must stay right-aligned (a CLAUDE.md layout rule). Links next to the wordmark are a failure, not a style choice.
