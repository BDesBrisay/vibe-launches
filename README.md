# Vibe Projects

The public Vibe Projects directory is an LCARS console that ranks projects by GitHub stars and links straight to the standalone apps. Asteria LCARS Classic and Activity Explorer have dedicated one-pagers. BuiltWright, MELTFORM and Deepmere are listed without a feedback form; every other project has one.

Run `npm ci` and `npm run build`. The build bundles the released Asteria LCARS Classic React package for the directory and the interactive console. Star counts come from GitHub at build time and refresh in the browser; `stars.json` is the fallback. Equal counts keep the order of `projects.json`. GitHub Actions deploys the `dist` directory.

Feedback opens a prefilled **public** GitHub issue. The visitor logs in, reviews it, and explicitly submits it. Makehouse Operations imports issues carrying the project marker. Existing project issues remain separate.

Set the project key in `support.json` to its public Buy Me a Coffee profile URL when payout setup is complete. An empty value keeps the button hidden. The directory’s forms can use one creator profile or separate project URLs. Support links inside the standalone apps are configured in their respective repositories.

The Activity Explorer chart uses sample data. Product screenshots supply share-card metadata.
