# Vibe Projects

The source of truth for what this product is, how it's built and how to run it. Read it before changing the code. When a change makes any part of it wrong, fix that part in the same change. The Behavior section at the end is generated from the flows in `flows/`, so it's always what the end-to-end tests prove.

## What it is

The public directory of Bryce’s apps, tools and games, at https://bdesbrisay.github.io/vibe-launches/. It is an LCARS console that ranks projects by GitHub stars and links to each one. Two projects have launch pages here, and most have a feedback form.

## Direction

Get a visitor into a good project quickly, and show off the Asteria LCARS package by using it for real. A good change makes projects easier to judge or open. Every number on the page is real.

## Users and roles

Visitors only. There are no accounts. Feedback goes through a prefilled public GitHub issue.

## Architecture

- `projects.json` holds every project. Its order breaks ties between equal star counts. A project without `feedback` is listed in the directory but gets no page here.
- `build.py` writes the launch, feedback and redirect pages to `dist/`, using `sections.py` for launch page content.
- `scripts/bundle.mjs` fetches star counts (or falls back to `stars.json`), renders `components/fleet.jsx` into `dist/index.html`, and bundles the browser scripts.
- In the browser the directory hydrates, asks the GitHub API for current counts and ranks again.
- A push to `main` deploys `dist/` to GitHub Pages.

## Run it locally

`npm ci`, then `npm run dev` builds the site and serves it at http://127.0.0.1:4391. It needs Node and Python 3. There is no watcher: run `npm run build` after an edit and reload.

## Conventions

- Build the directory from `asteria-lcars-classic` components. `components/fleet.css` handles layout and a few overrides.
- Stars come from GitHub, never by hand. `stars.json` is only the offline fallback.
- Screenshots in `assets/` show the real app.

<!-- builtwright:behavior:start -->

## Behavior

_Generated from the flows by `builtwright check`. Edit the flows, not this section._

```
home  Browse the projects
├─ launch-page  Try the LCARS console
├─ live-stars  Pick up new stars
├─ phone  Browse on a phone
└─ select-project  Put a project on the main viewer
```

### `home`: Browse the projects

The directory is an LCARS console. It lists every project with the most GitHub stars first, and opens on the top one.

- projects are listed by stars, and ties keep the catalog's order
- the main viewer opens on the top project
- each row links to its app or launch page

### `home/launch-page`: Try the LCARS console

Asteria's launch page runs the released component package as a working console.

_Starts from `home`._

- the console sends its test signal
- turning the relay off disables the signal
- the download is the package version the console runs

### `home/live-stars`: Pick up new stars

The page asks GitHub for current counts when it opens. If GitHub doesn't answer, it keeps the counts from the last build.

_Starts from `home`._

- a project that gains stars moves to the top without a new build
- all eight projects are still listed when GitHub refuses

### `home/phone`: Browse on a phone

On a narrow screen the rail becomes a colored stem and the ranked list does its job.

_Starts from `home`._

- the list is usable and nothing scrolls sideways

### `home/select-project`: Put a project on the main viewer

Choosing a project on the side rail or the star chart shows its screenshot, description, star count and links.

_Starts from `home`._

- a rail key shows that project
- a star chart point shows that project

<!-- builtwright:behavior:end -->
