# Hourly Rain Odds

A single-file web page that answers one question: **how hard is it going to rain?**

For each of the next 48 hours it shows the chance of precipitation by intensity —
**Light / Med / Heavy** — from hourly ensemble forecast runs, plus temperature,
humidity, wind, and gusts. No account, no API key, nothing tracked.

Version 53 · Built Dec 6, 2026

## Run it

There is no build step and no server. Open `index.html` in a browser, or serve
the folder with any static file server:

```sh
python3 -m http.server
```

Then open http://localhost:8000. The page fetches live forecast data in the
browser. It works offline too: a saved copy of the last forecast is bundled in
the file and used as a last resort when the network is unreachable.

## What it shows

- **Current conditions** in the header: a prominent full-width `Now` line
  shows what is happening right now, with a colored weather icon, a big
  temperature colored by the same temperature bands as the grid, the
  condition label, and the precipitation rate when wet (e.g.
  `48° Drizzle · 0.03 in/hr`), alongside the rain projection, so the header
  is not just a forecast. The current hour row and the `Now` line use
  real-time current conditions from Open-Meteo, overriding the hourly
  forecast for that hour. The Hourly chits mark the current hour with a
  `Now` badge. Optimized for modern iOS (viewport, safe area, no pinch
  zoom, no pull-to-refresh).
- **48-hour grid** of hourly Light / Med / Heavy precipitation odds, with a
  cumulative bar under each hour showing total chance of rain and how it splits
  across intensities.
- **Hourly view** with larger detail cards (chits) for each hour.
- **15-minute detail** under the hour rain starts, when minutely data is
  available.
- **Rain start** in minutes, from 15-minute data.
- **Precipitation type** per hour: Rain, Snow, Thunderstorm, Sleet, Drizzle,
  with the amount (e.g. `Rain · 0.04 in`) under wet hours.
- **Sunrise / sunset** markers on the exact hour rows where the sun rises
  and sets.
- **Date marks** on the date rows: US federal holidays, Super Bowl Sunday,
  daylight-saving changes, and season starts.
- **Locations**: use Current location, pick a preset (Hoboken / NYC /
  Orlando), or search any city or ZIP. Up to 6 favorites, saved locally.
- **Themes**: Dark, System, Light.
- **Share**: copies a link that opens the same location for anyone who opens
  it.

Intensity thresholds: Light starts at 0.01 in/hr, Medium at 0.1 in/hr,
Heavy above 0.3 in/hr. Odds come from the ensemble members, so a 60% Heavy
means 60% of ensemble runs expect heavy precipitation that hour.

## Data sources

- **Open-Meteo** (CC BY 4.0): forecast, geocoding, and the DWD ICON and
  UK Met Office ensembles. https://open-meteo.com/
- **US National Weather Service** (backup forecast).
  https://www.weather.gov/documentation/services-web-api
- **MET Norway** (CC BY 4.0, backup forecast). https://api.met.no/
- **BigDataCloud**: place name for Current location.
  https://www.bigdatacloud.com/

Forecasts are fetched live in the browser and cached for 20 minutes.
A bundled copy of the last forecast is used only when all sources are
unreachable.

## How it works

`index.html` is the whole app: HTML, CSS, and JavaScript in one file, with no
external fonts or scripts and no backend. The structure:

- **Baked data block** (`#hro-baked`): a JSON snapshot of the last forecast,
  used as the first paint and the offline fallback.
- **Core** (`#hro-core`): pure logic with no DOM access — converts Open-Meteo,
  NWS, and MET Norway responses into hour rows, applies ensemble odds,
  computes rain start, holidays, and date marks.
- **UI script**: DOM, network, storage, and lifecycle. Fetches fresh data,
  renders the grid and Hourly views, syncs the sticky header, manages
  locations, favorites, themes, and sharing.

State is kept in `localStorage` under `hro.*` keys (location, favorites,
saved forecast, view, theme, current-location mode). Clearing site data
resets it.

## Privacy

No account, no key, no analytics, no tracking. Location searches go to
Open-Meteo geocoding; Current location uses the browser geolocation API and
never leaves the device except as coordinates in the forecast request.

## License

MIT. See [LICENSE](LICENSE).

## Releases

Version history lives in [CHANGELOG.md](CHANGELOG.md). The version line
in the page and the top entry in the changelog always match. Every push
to `main` and every pull request runs the validation workflow
(`.github/workflows/validate.yml`): JavaScript syntax check, version
line vs changelog, and baked fallback data freshness. See
[CONTRIBUTING.md](CONTRIBUTING.md) for the release checklist.
