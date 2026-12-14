# Contributing

Thanks for helping with Hourly Rain Odds. This project is intentionally simple.
Please keep it that way.

## Source of truth

Edit `src/hourly-rain-odds.html`, the readable source. The shipped
`index.html` is generated from it (minified) by the release process;
never hand-edit `index.html`, your change would be overwritten.
The deployed app runs with no build step, no server, no package
manager, and no external fonts or scripts. Generating a release does
require the maintainer's dev kit (gate, re-bake, minify, tag, push).
Do not split the app into multiple runtime files.

## How to contribute

1. Branch from `main` (for example `feature/shorter-name` or
   `fix/header-alignment`).
2. Make the change in `src/hourly-rain-odds.html` (and `README.md` if
   it affects documented behavior).
3. Open a pull request against `main`. One change per PR when possible.
   CI runs syntax, version/changelog, baked-data, layout, audit, and
   core tests. The maintainer regenerates `index.html` on release.
4. Do not push directly to `main` and do not merge your own PR unless a
   maintainer asks you to.

## Release checklist (maintainer)

1. Re-bake the fallback data (`#hro-baked`) in the source. The gate
   and CI fail when the baked copy ended more than 6 hours ago.
2. Run the dev-kit gate: JS syntax, 34 core unit tests, Chrome and
   WebKit width sweeps at 320-430px, `file://` smoke test, baked
   freshness. A skipped WebKit sweep is reported as skipped.
3. Release script bumps the version line and CHANGELOG, minifies the
   source into `index.html`, bumps the service worker cache name,
   commits, tags `vN`, and pushes. GitHub Pages deploys from `main`
   and may lag a minute behind.

## What not to change

- **Light / Med / Heavy is the point of the project.** Never remove or
  replace the Light/Med/Heavy numbers or their headers.
- **Do not add tracking, analytics, accounts, or API keys.**
- Pinch-zoom lock in the viewport is a deliberate product decision.

## Before opening a PR

- Serve the folder (`python3 -m http.server`) and confirm the page
  loads and fetches live data.
- Check phone widths 320 to 430px: no horizontal scroll, header and
  grid columns aligned, no cut-off text.
- Keep data-source attribution accurate (Open-Meteo, NWS, MET
  Norway, BigDataCloud, Nominatim).

## Data and privacy

Forecasts come from Open-Meteo (CC BY 4.0), with the US National
Weather Service and MET Norway as fallbacks. Location search text
goes to the Open-Meteo geocoding API (Nominatim fallback);
coordinates go to the forecast providers and to BigDataCloud for
reverse geocoding of the current location. The app has no analytics
or tracking code; third-party providers may log requests under their
own policies. Preferences, favorites, and a saved forecast are stored
in the browser's localStorage only.
