# Contributing

Thanks for helping with Curb Your Forecast. This project is intentionally simple.
Please keep it that way.

## Source of truth

Edit `src/hourly-rain-odds.html`, the readable source. The shipped
`index.html` is generated from it (minified) by the release process;
never hand-edit `index.html`, your change would be overwritten.
The deployed app is one static file: no server, no package manager, and
no external fonts or scripts. Do not split it into multiple runtime files.

The full path from change to live, including release, rollback and
upkeep, is in [docs/PROCESS.md](docs/PROCESS.md). AI agents also follow
[AGENTS.md](AGENTS.md).

## How to contribute

1. Branch from `main` (for example `feature/shorter-name` or
   `fix/header-alignment`).
2. Make the change in `src/hourly-rain-odds.html`, and update the docs it
   affects (step 3 of the process lists them).
3. Open a pull request against `main`. One change per PR when possible.
   CI runs the same checks as `node tools/check.js`. The maintainer
   regenerates `index.html` on release.
4. Do not push directly to `main` and do not merge your own PR unless a
   maintainer asks you to.

## Release (maintainer)

Follow [docs/PROCESS.md](docs/PROCESS.md), steps 4 to 6.

## What not to change

- **Light / Med / Heavy is the point of the project.** Never remove or
  replace the Light/Med/Heavy numbers or their headers.
- **Do not add tracking, analytics, accounts, or API keys.**
- Pinch-zoom lock in the viewport is a deliberate product decision.

## Before opening a PR

- Run `node tools/check.js --build`. It covers phone widths 320 to 430px
  with fixed sample weather.
- Open the page once and confirm it loads live data, with no cut-off text.
- Keep data-source attribution accurate (Open-Meteo, NWS, MET
  Norway, BigDataCloud, Nominatim, ipwho.is).

## Data and privacy

Forecasts come from Open-Meteo (CC BY 4.0), with the US National
Weather Service and MET Norway as fallbacks. Location search text
goes to the Open-Meteo geocoding API, which has no backup;
coordinates go to the forecast providers and to BigDataCloud (Nominatim
fallback) to name the current location. If device location fails,
ipwho.is estimates a city from the IP address. The app has no analytics
or tracking code; third-party providers may log requests under their
own policies. Preferences, favorites, and a saved forecast are stored
in the browser's localStorage only.
