# Contributing

Thanks for helping with Hourly Rain Odds. This project is intentionally simple.
Please keep it that way.

## The one rule

`index.html` is the whole app: HTML, CSS, and JavaScript in a single file.
There is no build step, no server, no package manager, and no external fonts
or scripts. Do not split it into multiple files and do not add a build tool.
If a change needs a build step, it does not belong here.

## How to contribute

1. Branch from `main` (for example `feature/shorter-name` or
   `fix/header-alignment`).
2. Make the change in `index.html` (and `README.md` if it affects documented
   behavior).
3. Open a pull request against `main`. One change per PR when possible.
4. Do not push directly to `main` and do not merge your own PR unless a
   maintainer asks you to.

## Release checklist

For every release (a version bump):

1. Bump the version line in `index.html` (`Version N · Built ...` in
   About & sources) and add a `CHANGELOG.md` entry for the new version.
2. Re-bake the fallback data in `index.html` (`#hro-baked`) so it covers
   the next 48 hours from the current hour. A stale baked copy is caught
   by the validation workflow, but re-baking at release time is the rule.
3. Test at 320px and 390px: no horizontal overflow, header and body
   columns aligned, and the version line shows the new version.
4. Push the branch, merge to `main`, and tag the release (`git tag vN`).
   Delete the merged branch after merging.

## What not to change

- **Light / Med / Heavy is the point of the project.** Never remove or
  replace the Light/Med/Heavy numbers or their headers. Everything else is
  secondary.
- **Do not minify** the file. It is meant to stay readable.
- **Do not add tracking, analytics, accounts, or API keys.** The page fetches
  public forecast data in the browser and stores only local preferences.

## Before opening a PR

- Open `index.html` in a browser (or serve the folder with
  `python3 -m http.server`) and confirm the page loads and fetches live data.
- Check phone widths 320 to 430px: no horizontal scroll, header and grid
  columns aligned, no cut-off text.
- If the change is user-visible, update the version line in the
  About & sources section (`Version <n> · Built <date>`) so the deployed
  build can be identified.
- Keep the data-source attribution in the README and in the page footer
  accurate (Open-Meteo, NWS, MET Norway, BigDataCloud).

## Data and privacy

Forecasts come from Open-Meteo (CC BY 4.0), with the US National Weather
Service and MET Norway as fallbacks. Location search uses Open-Meteo
geocoding. No data is sent anywhere except as coordinates in the forecast
request, and nothing is tracked.
