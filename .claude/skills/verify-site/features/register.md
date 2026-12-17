# Register

Register appears in the desktop header, the mobile menu and the hero card. Every one should lead
to the same registration target. Until the Google Form exists, that target is the About section.

## Sub-features

- `register-target`: every Register link has the same `href`.
- `register-offsite`: once the target is an `http` URL, each link opens in a new tab with `rel="noopener noreferrer"`.
- `register-placeholder`: while `registrationUrl` is empty, each link is `#about` and scrolls to About.

## How to get to it (user POV)

- `Register` in the `Main` navigation (desktop).
- `Register` in the `Menu` dialog (mobile).
- `Register` in the hero card, beside `Book the hotel`.

## Driving it with the built-in browser

Preconditions:

- Baseline from the README at `width: 1280, height: 800`.

- **Targets.** `javascript_tool`
  `[...document.querySelectorAll('a')].filter(a => a.textContent.trim() === 'Register').map(a => [a.getAttribute('href'), a.target, a.rel])`
  returns three entries, all with the same `href`. For an `http` href, each has `target` `_blank`
  and `rel` `noopener noreferrer`. For `#about`, both are empty.
- **Hero click.** Click the hero card's `Register` (the one inside the `Three days of trick-taking`
  region). For `#about`, the hash becomes `#about` and the About heading is at the top. For a URL,
  a new tab opens on that URL (`tabs_context` lists it). Close that tab afterwards.
- **Header and menu.** Repeat the click from the `Main` nav at 1280 wide, and from the `Menu`
  dialog after `preset: mobile` and a reload.
- **Proof.** Write the target list and each click result to `.verify/evidence/register.txt`.

## Gotchas

- `#about` is a deliberate placeholder (CLAUDE.md). Report it as the placeholder state, not as a broken link.
- Opening the real Google Form only proves it loads. Never submit it.
