# Saras

A simple web tool that helps kids learn through games.

It is a static React app. There is no back end or database.

## Requirements

- [Node.js](https://nodejs.org) 24 (see `.nvmrc`; `nvm use` picks it up)
- [Yarn](https://classic.yarnpkg.com) 1.x

## Run it locally

```sh
yarn install
yarn run dev
```

Then open http://localhost:7001.

## Build it

```sh
yarn run build
```

This writes the production site to `docs/`, replacing whatever was there. Don't
put anything else in that folder. To try the build locally, run
`yarn run preview` and open the address it prints.

## Host it on GitHub Pages

1. Run `yarn run build` and commit `docs/` to `main`.
2. In the repository's **Settings > Pages**, choose **Deploy from a branch**,
   then `main` and `/docs`.

The site is served from https://saras.kids. GitHub Pages reads that domain from
`docs/CNAME`, which each build copies from `public/CNAME`. To change the domain,
edit `public/CNAME`, not the copy in `docs/`, and update it in **Settings >
Pages** too.

The build assumes the site lives at the root of its domain. If it moves to a
subfolder, change `PRODUCTION_BASE` in `vite.config.ts`.

## Analytics

[Plausible](https://plausible.io) counts page visits. Its script comes from the
`@plausible-analytics/tracker` package and is served from this site, under
`/analytics`. The visits themselves are sent to `plausible.io`, because GitHub
Pages can't pass requests on. Every page is counted. A game counts once each time
it is opened, however many rounds are played.

`PLAUSIBLE_ANALYTICS_KEY` is the site's domain in Plausible. It defaults to
`saras.kids`, in `.env`, and is visible in the built site, so it isn't a secret.
To override it, set it in the shell or in a `.env.local` file, which git ignores.
An empty value builds the site without analytics:

```sh
PLAUSIBLE_ANALYTICS_KEY= yarn run build
```

If you host your own copy of this site, change the value in `.env`, or your visits
will be counted as this site's.

## Icons

The browser tab, Apple touch and Android icons are in `public/`, and are copied
into each build as they are. `favicon.svg` is a bolder, simpler veena that stays
clear at small sizes, and `favicon.ico` is made from it. The larger PNGs are made
from `src/assets/app-icon.svg`.

## Other tasks

| Command                 | What it does                         |
| ----------------------- | ------------------------------------ |
| `yarn run test`         | Runs the unit tests                  |
| `yarn run typecheck`    | Checks the TypeScript types          |
| `yarn run lint:css`     | Checks the CSS, including rule order |
| `yarn run lint:css:fix` | Fixes what it can, such as order     |

## License

Saras is open source under the [MIT license](LICENSE). You are free to use, copy
and change it. If you do, keep the license file, which credits this project and
links to this repository.
