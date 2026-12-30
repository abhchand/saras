# Saras

A simple web tool that helps kids learn through games. Keep it engaging but not
overstimulating.

## Stack

- React and TypeScript, built with Vite. Use Yarn 1.x, not npm.
- `react-router` for routing. Routes are listed in `src/App.tsx`.
- No back end or database. All data is read from static JSON or YAML files, kept
  in `src/data/`. JSON can be imported directly; YAML needs a Vite plugin, which
  is not set up yet.

## Commands

- `yarn run dev`: dev server on `localhost:7001`
- `yarn run build`: type check, then production build into `docs/`
- `yarn run typecheck`
- `yarn run test`: Vitest unit tests, kept beside the code as `name.test.ts`
- `yarn run lint:css`, or `yarn run lint:css:fix` to sort and fix

Run `yarn run build`, `yarn run test` and `yarn run lint:css` before finishing a change.

## Rules

- **Reuse components.** Build repeatable elements (buttons, toggles, form inputs
  and so on) as shared components in `src/components/`, and export them from
  `src/components/index.ts`. Check there before writing a new one.
- **Use CSS variables.** Keep shared values such as colors, font sizes and
  spacing in `src/styles/variables.css`, and use them instead of raw values.
- **Sort CSS in rational order.** Positioning, box model, typography, visual,
  animation, misc. Stylelint enforces this.
- **Never edit `docs/` by hand.** It is build output for GitHub Pages, and each
  build empties it.
- **Keep paths base-aware.** The live site is at the root of https://saras.kids,
  but use react-router links and imported assets, not hard-coded absolute URLs.
- **Keep `public/CNAME`.** It sets the live domain. Each build copies it into
  `docs/`.

- **Keep analytics out of games.** `src/lib/analytics.ts` treats any path below a
  collection, such as `/math/basic-arithmetic`, as a game, so give new games a
  path like that. Builds for the live site need `PLAUSIBLE_ANALYTICS_KEY`; see
  the README.

## Layout

- `src/pages/<Name>/`: one folder per page
- `src/components/<Name>/`: one folder per shared component
- `src/lib/`: plain functions that any page can use
- `src/styles/`: variables and base styles
- Component styles are CSS Modules (`Name.module.css`) beside the component, with
  camelCase class names
