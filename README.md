# Hourly Rain Odds

A single-file web page that answers one question: **how hard is it going to rain?**

For each of the next 48 hours it shows the chance of precipitation by intensity —
**Light / Med / Heavy** — from hourly ensemble forecast runs, plus temperature,
humidity, wind, and gusts. No account, no API key, nothing tracked.

The current version is the top entry in [CHANGELOG.md](CHANGELOG.md);
the page shows it under About & sources.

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

- **Current conditions** in the header: the now-line shows the current
  hour with a weather icon, a big temperature colored by the same
  temperature bands as the grid, the condition label, a small muted
  feels-like when it differs by 3°F or more, and the precipitation rate
  when wet (e.g. `48° Clear · Feels 43°`). Current conditions from
  Open-Meteo override the hourly forecast for that hour. The Grid/Hourly
  toggle sits on the temperature row; Refresh is the only top-right
  button. Optimized for modern iOS (viewport, safe area, no pinch zoom,
  no pull-to-refresh).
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
  SF), or search any city or ZIP. Up to 6 favorites, saved locally. The
  location is written into the URL fragment, so a copied link opens the
  same place.
- **Themes**: Dark, System, Light.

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
- **Nominatim / OpenStreetMap** (backup place search when Open-Meteo
  geocoding fails). https://nominatim.openstreetmap.org/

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
  and computes the rain summary. It is exported for Node so the dev kit
  can unit-test it.
- **UI script**: DOM, network, storage, and lifecycle. Fetches fresh data,
  renders the grid and Hourly views, manages locations, favorites,
  themes, holidays, and date marks.

State is kept in `localStorage` under `hro.*` keys (location, favorites,
saved forecast, view, theme, current-location mode). Clearing site data
resets it.

## Privacy

No account, no key, no analytics, no tracking. To fetch a forecast the
page sends the location's coordinates to Open-Meteo, and to the US
National Weather Service or MET Norway when Open-Meteo is unavailable.
Place searches go to Open-Meteo geocoding, with Nominatim as backup.
Current location uses the browser geolocation API; the coordinates go to
the forecast services above and to BigDataCloud for the place name. The
selected location is also written into the URL fragment, which stays on
the device unless the link is copied and shared. Requests omit
credentials.

## License

MIT. See [LICENSE](LICENSE).

## Releases

Version history lives in [CHANGELOG.md](CHANGELOG.md). The version line
in the page and the top entry in the changelog always match. Every push
to `main` and every pull request runs the validation workflow
(`.github/workflows/validate.yml`): JavaScript syntax check, version
line vs changelog, and baked fallback data freshness. See
[CONTRIBUTING.md](CONTRIBUTING.md) for the release checklist.
