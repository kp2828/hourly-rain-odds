<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-horizontal-on-dark.png">
    <img src="assets/logo-horizontal-on-light.png" alt="Hourly Rain Odds — How hard is it going to rain?" width="560">
  </picture>
</p>

<p align="center">
  <strong>See the odds of light, medium, and heavy precipitation for each of the next 48 hours.</strong>
</p>

<p align="center">
  <a href="https://kp2828.github.io/hourly-rain-odds/"><strong>Open Hourly Rain Odds</strong></a>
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

## Why Hourly Rain Odds?

A single chance-of-rain percentage does not tell you whether to expect drizzle
or a downpour. Hourly Rain Odds shows a separate estimate for each intensity,
hour by hour, so you can plan around both the chance and the expected severity.

The app uses ensemble forecasts: multiple forecast runs provide a range of
possible outcomes. There is no account or API key to set up.

## Features

- **48-hour grid:** Light, Med, and Heavy odds for each hour, with a
  precipitation bar, temperature, humidity, wind, and gusts.
- **Hourly view:** Switch from the grid to larger detail cards.
- **Current conditions:** See the temperature or feels-like temperature,
  current condition, and a plain-language rain summary.
- **Rain timing:** See when precipitation is expected to start and a
  15-minute detail row under the onset hour.
- **Precipitation details:** See the expected rate and type for wet hours:
  rain, snow, thunderstorm, sleet, or drizzle.
- **Places:** Use your current location or search for a city or ZIP code.
  Save up to three places, choose a default, and drag to reorder them.
- **Personal settings:** Choose a view, System/Dark/Light appearance,
  temperature display, and optional humidity and wind columns.
- **Time markers:** See sunrise and sunset, plus date marks for US federal
  holidays, Super Bowl Sunday, daylight-saving changes, and season starts.

## How the odds work

An ensemble contains multiple forecast runs, called members. For each hour,
the app uses those members to estimate the percentage in each precipitation
intensity band:

| Band | Precipitation rate |
| --- | --- |
| Light | 0.01 to less than 0.1 in/hr |
| Med | 0.1 to 0.3 in/hr |
| Heavy | More than 0.3 in/hr |

For example, **60% Heavy** means 60% of the ensemble runs expect heavy
precipitation in that hour. These are forecast estimates, not guarantees.

The bands are mutually exclusive: a member's rate falls in at most one band
for an hour. Adding the band percentages gives the share of members in those
defined bands; it is not necessarily the same as a separately reported overall
precipitation chance.

## Data sources and privacy

Forecasts are fetched in your browser. The app uses:

- [Open-Meteo](https://open-meteo.com/) for forecasts, geocoding, and the
  DWD ICON and UK Met Office ensembles (CC BY 4.0).
- [US National Weather Service](https://www.weather.gov/documentation/services-web-api)
  and [MET Norway](https://api.met.no/) for backup forecasts (MET Norway:
  CC BY 4.0).
- [BigDataCloud](https://www.bigdatacloud.com/) to name the current location.
- [Nominatim / OpenStreetMap](https://nominatim.openstreetmap.org/) as a
  backup for place search.

There is **no account, API key, analytics, or tracking** in the app. Forecast
requests send the selected location's coordinates to the relevant weather
service. Place searches go to Open-Meteo geocoding, with Nominatim as a
backup. If you use current location, the browser asks for location access and
the coordinates are also sent to BigDataCloud for a place name. Requests
omit credentials.

Places, settings, and a saved forecast are stored on your device. The selected
location and non-default settings are also written to the URL fragment; they
can be shared when you copy the link. Clearing site data resets locally saved
state.

## Install and use offline

Open **[Hourly Rain Odds](https://kp2828.github.io/hourly-rain-odds/)** in a
phone or desktop browser. On iPhone, choose **Share → Add to Home Screen** to
launch it with its own icon and a full-screen display.

The app checks for updates when opened. Its service worker lets the app shell
open offline; a saved or bundled forecast can provide a fallback when weather
services are unreachable. An offline forecast may be stale.

## How it works

`index.html` is the whole app: HTML, CSS, and JavaScript in one file, with
no external fonts or scripts and no backend. The shipped file is minified
(about 39 KB gzipped); the readable source is `src/hourly-rain-odds.html`,
and releases minify it into `index.html`. A small service worker (`sw.js`)
makes the Pages copy installable and lets the shell open offline.

- **Baked data block** (`#hro-baked`): a JSON snapshot of a recent
  forecast, first paint and offline fallback.
- **Core** (`#hro-core`): pure logic, no DOM. Converts Open-Meteo, NWS,
  and MET Norway responses into hour rows, applies ensemble odds,
  computes the rain summary. Exported for Node unit tests.
- **UI script**: DOM, network, storage, lifecycle.

State is kept in `localStorage` under `hro.*` keys. Clearing site data
resets it.

## Development

The app has no backend or build step for local use. The deployed `index.html`
contains the HTML, CSS, and JavaScript; the readable source is
[`src/hourly-rain-odds.html`](src/hourly-rain-odds.html). Releases minify the
source into `index.html`.

Open `index.html` in a browser, or serve the repository with a static server:

```sh
python3 -m http.server
```

Then visit <http://localhost:8000>. Forecast requests are made by the browser.
A bundled forecast snapshot provides the initial display and an offline
fallback.

The core forecast logic is separated from the UI and exported for Node tests.
GitHub Actions run validation (syntax, version/changelog, baked-data
freshness, static audit, 34 core tests) and a phone-width layout check;
the local gate adds browser audits and a WebKit sweep (320-430 px). See
[CONTRIBUTING.md](CONTRIBUTING.md) for the development and release checklist.

Brand assets are in [`assets/`](assets/), including the icon set in
[`assets/brand/`](assets/brand/). Release history is in
[CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE).
