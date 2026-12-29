# Midwest Trick Taking Con

The website for the Midwest Trick Taking Con, the first annual convention for
trick-taking, climbing and shedding card games — July 23 to 25, 2027, in
Minneapolis.

One page, no backend. It gives people the dates, the venue, the hotel block and
what happens at the con, and it links out to the registration form. It builds to
plain static files and is published on Porkbun.

React 19 and TypeScript, bundled with Webpack 5. Package manager is yarn
(classic); Node >= 24.22.3.

## Getting started

```bash
git clone git@github.com:T-martens/Midwest-Trick-Taking-Con.git
cd Midwest-Trick-Taking-Con
yarn install
yarn start          # dev server on http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `yarn start` | Dev server on port 3000 with hot reload |
| `yarn dev` | Development build in watch mode, no server |
| `yarn build` | Production build into `dist/` |
| `yarn lint` | ESLint over `src/` |
| `yarn test` | Jest |
| `yarn format` / `yarn format:check` | Prettier over `src/` |

## Releasing

Merge into `main`. GitHub Actions (`.github/workflows/ci.yml`) runs the checks, builds the
site and commits the contents of `dist/` to the `release` branch. If a check fails, nothing is
published.

Porkbun's GitHub Connect should point at `release`, not `main`: it needs the built files, with
`index.html` at the top level. Never edit `release` by hand, because the next release replaces
its contents.

To undo a release, revert the change on `main`.

## Project structure

```
public/
  index.html              Page template, meta tags and favicons
  fonts/                  Self-hosted Gabarito and Manrope
src/
  index.tsx               Entry point; loads global styles, then App
  App.tsx                 Header, main (Hero, About, Activities, Schedule, Hotel), Footer
  content.ts              All copy, links and the .ics calendar file
  content.test.ts         Tests for the calendar generation
  App.test.tsx            Tests that the page renders and the menu works
  components/<Name>/      One folder per component, .tsx beside its .scss
  styles/
    tokens.css            Design tokens (colour, type, spacing, motion)
    base.css              Reset, base element styles, responsive token steps
    index.scss            Shared patterns: .Button, .Link, .Rows, .SectionSplit
    _media.scss           The single --md breakpoint, at 60rem
  types/scss.d.ts         Lets TypeScript accept style imports
test/
  setup.js                jsdom stubs for matchMedia and <dialog>
  styleStub.js            Stands in for style imports under Jest
```

`DESIGN.md` documents the visual system and the rules behind it. `PRODUCT.md`
records who the site is for and which facts are settled.

## Conventions

- Class names follow SUIT CSS: `Hero`, `Hero-title`, `Button--primary`.
- Facts and URLs live in `src/content.ts`; headings and the hero copy sit in their
  components. An empty hotel name, rate or contact email shows a dashed placeholder.
- One breakpoint, `--md` at 60rem. Resist adding a second.
- Colours and fonts come from tokens, never literal values in a component.

## Gotcha: generic calls in `.tsx` files

Tests compile through Babel, while the build uses the TypeScript compiler, and
the two disagree on one piece of syntax. In a `.tsx` file Babel reads

```ts
const ref = useRef<HTMLDialogElement>(null); // becomes the boolean `false`
```

as two comparison operators rather than a type argument, so the value is wrong
under Jest while working correctly in the browser. Annotate the variable
instead:

```ts
const ref: React.RefObject<HTMLDialogElement | null> = useRef(null);
```

The same applies to `useState<Game[]>([])` and any other generic call. Plain
`.ts` files are unaffected.

## License

MIT. See [LICENSE](LICENSE).
