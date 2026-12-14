<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-horizontal-on-dark.png">
    <img src="assets/logo-horizontal-on-light.png" alt="Hourly Rain Odds — How hard is it going to rain?" width="560">
  </picture>
</p>

<p align="center">
  <a href="https://kp2828.github.io/hourly-rain-odds/"><strong>Open the live app</strong></a>
  ·
  <a href="CHANGELOG.md">Changelog</a>
  ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <img src="https://github.com/kp2828/hourly-rain-odds/actions/workflows/validate.yml/badge.svg" alt="Validate">
  <img src="https://github.com/kp2828/hourly-rain-odds/actions/workflows/layout-check.yml/badge.svg" alt="Layout check">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license">
</p>

<p align="center">
  <img src="assets/screenshot-dark.png" alt="Hourly Rain Odds showing a 48-hour grid of Light, Med, and Heavy precipitation odds" width="320">
</p>

## The problem

Most weather apps answer "will it rain?" with a single percentage. That number
hides the thing you actually plan around: a 60% chance of drizzle and a 60%
chance of a downpour are the same headline and completely different days.

Hourly Rain Odds answers **how hard is it going to rain?** For each of the
next 48 hours it splits the precipitation chance by intensity —
**Light / Med / Heavy** — computed from hourly ensemble forecast runs, so you
can see whether to grab a shell, an umbrella, or just stay in.

## What it shows

- **48-hour odds grid** — Light, Med, and Heavy chance per hour with a
  cumulative bar showing total precipitation chance and how it splits across
  intensities, plus temperature, humidity, wind, and gusts.
- **Current conditions** — big temperature (or feels-like, your choice),
  condition, and a plain-language verdict such as "Rain now · until Tue 12 AM".
- **Hourly view** — larger detail cards for the next hours, switchable with
  the Grid/Hourly toggle.
- **Rain start and 15-minute detail** — when precipitation starts, from
  15-minute data, with a detail row under the onset hour.
- **Precipitation type and amount** per wet hour: Rain, Snow, Thunderstorm,
  Sleet, or Drizzle, with the expected rate.
- **Your places** — current location plus up to 3 saved places with a marked
  default, drag-to-reorder, and city/ZIP search. Settings and places are
  saved on your device and can ride in a shared link.
- **Settings** — Temp/Feels swap, Grid/Hourly, appearance
  (System/Dark/Light), and optional Humidity/Wind columns, in an
  settings sheet.
- **Sunrise/sunset markers** and date marks for US federal holidays,
  Super Bowl Sunday, daylight-saving changes, and season starts.

Intensity thresholds: Light starts at 0.01 in/hr, Medium at 0.1 in/hr,
Heavy over 0.3 in/hr (Light 0.01 to under 0.1, Med 0.1 to 0.3; the three are mutually exclusive bands, so they do not sum to a total chance). Odds come from ensemble members, so 60% Heavy means
60% of ensemble runs expect heavy precipitation that hour.

## Use it

Open **[kp2828.github.io/hourly-rain-odds](https://kp2828.github.io/hourly-rain-odds/)**
on any phone or desktop browser. No account, no API key, nothing tracked.
On iPhone, Share → Add to Home Screen installs it with its own icon and
full-screen launch. It checks for updates on open; offline it shows the saved or bundled forecast, which may be stale.

There is no build step and no server. To run it locally, open `index.html`
in a browser or serve the folder with any static file server:

```sh
python3 -m http.server
```

Then open http://localhost:8000. The page fetches live forecast data in the
browser. A bundled snapshot of a recent forecast paints instantly and serves
as the offline fallback when no weather service is reachable.

## Data sources

- **Open-Meteo** (CC BY 4.0) — forecast, geocoding, and the DWD ICON and
  UK Met Office ensembles. https://open-meteo.com/
- **US National Weather Service** — backup forecast.
  https://www.weather.gov/documentation/services-web-api
- **MET Norway** (CC BY 4.0) — backup forecast. https://api.met.no/
- **BigDataCloud** — place name for current location.
  https://www.bigdatacloud.com/
- **Nominatim / OpenStreetMap** — backup place search.
  https://nominatim.openstreetmap.org/

Forecasts are fetched live in the browser on every open. If a service is
down, the page falls through the chain above and says so in plain language.

## How it works

`index.html` is the whole app: HTML, CSS, and JavaScript in one file, with
no external fonts or scripts and no backend. The shipped file is minified
(about 39 KB gzipped); the readable source is `src/hourly-rain-odds.html`,
and releases minify it into `index.html`. A small service worker (`sw.js`)
makes the Pages copy installable and lets the shell open offline; weather
data always comes live from the network.

- **Baked data block** (`#hro-baked`) — a JSON snapshot of a recent
  forecast, used as the first paint and the offline fallback.
- **Core** (`#hro-core`) — pure logic with no DOM access. Converts
  Open-Meteo, NWS, and MET Norway responses into hour rows, applies
  ensemble odds, and computes the rain summary. Exported for Node so the
  dev kit can unit-test it.
- **UI script** — DOM, network, storage, and lifecycle. Fetches fresh data,
  renders the grid and Hourly views, manages locations, favorites, themes,
  holidays, and date marks.

State is kept in `localStorage` under `hro.*` keys (location, favorites,
default place, saved forecast, view, theme, temperature mode, columns).
Clearing site data resets it. Brand assets live in `assets/`, with the full
icon set in `assets/brand/`.

## Privacy

No account, no key, no analytics, no tracking. To fetch a forecast the page
sends the location's coordinates to Open-Meteo, and to the US National
Weather Service or MET Norway when Open-Meteo is unavailable. Place searches
go to Open-Meteo geocoding, with Nominatim as backup. Current location uses
the browser geolocation API; the coordinates go to the forecast services
above and to BigDataCloud for the place name. The selected location and
non-default settings are written into the URL fragment, which stays on the
device unless the link is copied and shared. Requests omit credentials.

## Development

Every push to `main` and every pull request runs the validation and layout
workflows in `.github/workflows/`: JavaScript syntax check, version line vs
changelog, baked fallback data freshness, and a headless-Chrome phone-width
layout sweep, and a static audit (`tools/audit.js`: size, dead CSS, sinks,
PWA files, repo hygiene). The local gate adds 34 core unit tests (including
DST and date-line cases), a browser audit (tap targets, labels, width x
theme matrix), and a WebKit
sweep (320–430 px, no horizontal scroll). See
[CONTRIBUTING.md](CONTRIBUTING.md) for the release checklist.

Version history lives in [CHANGELOG.md](CHANGELOG.md). The version shown
under About & sources in the app and the top changelog entry always match.

## License

MIT. See [LICENSE](LICENSE).
