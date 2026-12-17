# Convention site verification map

This is the maintained source for verifying what a visitor can do on the site. Read this index,
then use the matching feature file as the recipe.

## Baseline preconditions

- `site.sh launch` printed `ready: http://localhost:3100`, and `site.sh doctor` printed `doctor: healthy`.
- The built-in browser is on `http://localhost:3100`, freshly loaded, at the width the recipe names.
- Never drive an instance this run did not start (port 3000 is the owner's).

## Driving conventions

- Find elements by role and accessible name, never by coordinates.
- Reload after changing width. The mobile preset also emulates a touch device.
- Use `javascript_tool` only to read state, never to click or navigate for the visitor.

## Proof and skip reporting

- Record the feature ID, width, action and resulting state for every artifact in `.verify/evidence/`.
- Static layout gets a `site.sh shot` PNG. Interaction state gets a `.txt` record.
- Report an entry point you could not reach, with the reason. Don't report it as verified through another path.

## Feature entry contract

Each file has an H1 and a one-paragraph description, then these H2s in order: `Sub-features`,
`How to get to it (user POV)`, `Driving it with the built-in browser`, `Gotchas`.

## Features

- [Section navigation](./section-nav.md): desktop header links jump to each section.
- [Mobile menu](./mobile-menu.md): the `Menu` dialog below 960px opens, navigates and closes.
- [Register](./register.md): every Register link resolves to the registration target.
- [Add to calendar](./add-to-calendar.md): the footer button downloads a correct `.ics` file.
