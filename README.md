<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-horizontal-on-dark.png">
    <img src="assets/logo-horizontal-on-light.png" alt="Hourly Rain Odds — How hard is it going to rain?" width="560">
  </picture>
</p>

<p align="center">
  <strong>Find the best time to head outside with separate odds of light, medium, and heavy precipitation for each of the next 48 hours.</strong>
</p>

<p align="center">
  <a href="https://kp2828.github.io/hourly-rain-odds/"><strong>Open Hourly Rain Odds</strong></a>
  ·
  <a href="CHANGELOG.md">Changelog</a>
  ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <a href="https://github.com/kp2828/hourly-rain-odds/actions/workflows/validate.yml"><img src="https://github.com/kp2828/hourly-rain-odds/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="https://github.com/kp2828/hourly-rain-odds/actions/workflows/layout-check.yml"><img src="https://github.com/kp2828/hourly-rain-odds/actions/workflows/layout-check.yml/badge.svg" alt="Layout check"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-proprietary-red.svg" alt="Proprietary license"></a>
</p>

<p align="center">
  <strong>48 hours</strong> · <strong>3 intensity bands</strong> · <strong>two forecast ensembles</strong> · <strong>no account, no tracking</strong> · <strong>installable, works offline</strong>
</p>

<p align="center">
  <img src="assets/hero.jpg" alt="A cloud over a city at night with yellow, orange, and red rain strokes for light, medium, and heavy precipitation" width="100%">
</p>

<table align="center">
  <tr>
    <td align="center"><img src="assets/demo.gif" alt="Live demo: scrolling 48 hours, hourly cards, settings" width="300"><br><sub>Grid, hourly cards, settings</sub></td>
    <td align="center"><img src="assets/screenshot-dark.png" alt="Hourly Rain Odds in dark mode showing hourly Light, Med, and Heavy precipitation odds alongside weather conditions" width="300"><br><sub>48 hours at a glance</sub></td>
  </tr>
</table>

<p align="center">
  <a href="assets/demo.mp4">Watch the demo video</a>
</p>

## How hard is it going to rain?

A 60% chance of rain can mean very different things for a walk, a bike ride,
or an outdoor event. Knowing how hard it might rain can change which hour
you choose.

Consider two hours with the same total odds across the three intensity bands.

| Hour | Light | Med | Heavy | Total |
| --- | ---: | ---: | ---: | ---: |
| 9 AM | 50% | 10% | 0% | 60% |
| 3 PM | 10% | 10% | 40% | 60% |

If you're trying to avoid a downpour, the morning looks like the better bet.

Hourly Rain Odds makes that comparison easy. Open it in your browser,
choose a location, and read across each hour. No account or API key required.

## Features

- **48-hour forecast.** Compare Light, Med, and Heavy odds in a compact
  grid or switch to larger hourly cards.
- **Rain timing.** See when precipitation is expected to start, with
  15-minute detail under the onset hour.
- **Precipitation details.** Check the expected rate and type, including
  rain, drizzle, snow, sleet, and thunderstorms.
- **Current conditions.** Get a plain-language rain summary, current
  conditions, and actual or feels-like temperature.
- **Weather at a glance.** Compare precipitation bars, temperature,
  humidity, wind, and gusts alongside the odds.
- **Saved places.** The app opens on your current location; your
  chosen default place is the fallback when location is unavailable.
  Search by city or ZIP code, save favorite places, and reorder them.
- **Display preferences.** Choose light, dark, or system appearance and
  customize the forecast view and optional weather columns.
- **Time markers.** See sunrise, sunset, daylight-saving changes, season
  starts, US federal holidays, and Super Bowl Sunday.

## How the odds work

An ensemble is a collection of forecast runs, called *members*, that
represent different possible weather outcomes. Hourly Rain Odds uses
these outcomes to estimate how likely each precipitation intensity is
for a given hour.

### Intensity bands

| Band | Average precipitation rate |
| --- | --- |
| Light | At least 0.01 but less than 0.1 in/hr |
| Med | 0.1 through 0.3 in/hr, inclusive |
| Heavy | More than 0.3 in/hr |

The rate is the precipitation accumulated over an hour, expressed as an
average rate for that hour. A brief burst of intense rain can have a lower
hourly average.

Amounts are measured as **liquid-equivalent precipitation**, including
snow. For snowfall, the rate represents the equivalent amount of liquid
water, rather than the depth of accumulated snow.

Trace amounts below 0.01 in/hr fall outside all three bands.

### Calculating the percentages

For each hour, the app:

1. Pools forecast members from the DWD ICON and UK Met Office (UKMO)
   ensembles.
2. Gives every valid member equal weight. A model contributing more valid
   members therefore has more influence on the result.
3. Assigns each valid member to at most one intensity band based on its
   hourly precipitation rate.
4. Divides the number of members in each band by the total number of valid
   members for that hour, including dry and trace outcomes.
5. Converts each result to a percentage and rounds it to the nearest
   whole percent.

```text
Band odds = 100 × members in the band / all valid members for the hour
```

For example, **60% Heavy** means that approximately 60% of the valid
ensemble members forecast more than 0.3 inches of liquid-equivalent
precipitation during that hour.

The three bands are mutually exclusive. Their percentages can add up to
less than 100% because some members predict dry or trace conditions.
Rounding can also affect the displayed total.

The sum of the bands can differ from an overall precipitation probability
reported by another forecast.

### When ensemble data is unavailable

When ensemble data is unavailable, the app can fall back to estimated
intensity odds derived from the available forecast data. These fallback
percentages are estimates rather than direct counts of ensemble members.

All forecast odds carry uncertainty. Actual conditions can differ from
the forecast.

## Data sources

The app fetches public weather and location data directly from your browser.

| Provider | Purpose |
| --- | --- |
| [Open-Meteo](https://open-meteo.com/) | Forecasts, place search, and access to DWD ICON and UK Met Office ensembles (CC BY 4.0) |
| [US National Weather Service](https://www.weather.gov/documentation/services-web-api) | Backup forecasts |
| [MET Norway](https://api.met.no/) | Backup forecasts (CC BY 4.0) |
| [BigDataCloud](https://www.bigdatacloud.com/) | Place names for your current coordinates |
| [Nominatim / OpenStreetMap](https://nominatim.openstreetmap.org/) | Backup place search |

## Privacy

**No accounts, API keys, analytics, or tracking.** Hourly Rain Odds runs
in your browser and has no application backend or database.

### What leaves your browser

- **Forecast requests** send the selected location's coordinates,
  rounded to 2 decimal places (about 1.1 km), to the relevant weather
  services. Precise GPS coordinates are never stored or sent.
- **Place searches** send your search text to Open-Meteo's geocoding
  service, with Nominatim as a fallback.
- **Current location** requires browser permission. The app also sends
  your coordinates to BigDataCloud to obtain a place name.

Requests omit credentials. Third-party providers may log requests under
their own privacy policies. A Content-Security-Policy restricts the page
to connecting only to the weather and geocoding hosts listed above.

### What stays on your device

Saved places, preferences, and a saved forecast are stored in your
browser's `localStorage` under `hro.*` keys. Clearing site data resets
this locally saved state.

### Sharing a link

The URL fragment (the part after `#`) contains the selected location and
non-default settings. Anyone you share the full link with can see that
information. Check the link before sharing a private location.

## Install and use offline

[Open Hourly Rain Odds](https://kp2828.github.io/hourly-rain-odds/) in a
phone or desktop browser.

On iPhone, choose **Share → Add to Home Screen** to launch the app from
its own icon. Other supported browsers offer installation through their
browser menus.

The app checks for updates when opened. A service worker caches the app
shell so it can open offline after an initial online visit.

**Live weather requires an internet connection.** If weather services are
unreachable, the app can display a saved forecast or a bundled forecast
snapshot. Offline forecasts may be out of date.

## Development

Hourly Rain Odds is a static, single-page web app built with HTML, CSS,
and JavaScript. It runs without a backend, package manager, external
fonts, or external scripts.

### Run locally

Open `index.html` directly in a browser, or serve the repository root
with a static HTTP server.

```sh
python3 -m http.server
```

Visit <http://localhost:8000>. No build step is required to run the
shipped app.

### Source and build

**Edit [`src/hourly-rain-odds.html`](src/hourly-rain-odds.html).**
It is the readable source of truth. The shipped `index.html` is generated
and minified during release. Hand edits to it will be overwritten.

| File | Purpose |
| --- | --- |
| [`src/hourly-rain-odds.html`](src/hourly-rain-odds.html) | Readable application source |
| [`index.html`](index.html) | Minified application deployed to GitHub Pages |
| [`tools/build.js`](tools/build.js) | Generates the minified application |
| [`tools/rebake.js`](tools/rebake.js) | Refreshes the bundled forecast snapshot |
| [`tools/core-test.js`](tools/core-test.js) | Unit tests for the forecast logic |
| [`tools/audit.js`](tools/audit.js) | Static application and repository checks |
| [`sw.js`](sw.js) | Service worker for offline loading |
| [`manifest.webmanifest`](manifest.webmanifest) | Installation metadata and icons |
| [`assets/`](assets/) | Brand assets and screenshots |

The application source contains three main parts.

- **Bundled forecast (`#hro-baked`)** — A JSON snapshot used for the
  initial display and as an offline fallback.
- **Forecast core (`#hro-core`)** — DOM-independent logic that converts
  provider responses into hourly rows, applies ensemble odds, and
  generates the rain summary.
- **Interface script** — Rendering, network requests, browser storage,
  and application lifecycle.

### Tests and continuous integration

Run the core unit tests against the readable source with Node.js.

```sh
node tools/core-test.js src/hourly-rain-odds.html
```

Run the static audit with:

```sh
node tools/audit.js
```

GitHub Actions checks JavaScript syntax, version and changelog consistency,
bundled forecast freshness, static audit results, and core unit tests.
A separate layout workflow checks the shipped app at phone widths in
headless Chrome.

The maintainer's local release checks also cover browser behavior,
WebKit layouts, and direct `file://` loading.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow and
release checklist. A native iOS port is planned; the parity contract and
golden test vectors live in
[`docs/swift-transition.md`](docs/swift-transition.md) and
[`docs/swift-parity-vectors.json`](docs/swift-parity-vectors.json), and
brand rules in [`BRAND.md`](BRAND.md).

## Questions

**Why do Light, Med, and Heavy not add up to the chance of rain?**
They are mutually exclusive bands. Members predicting dry or trace
conditions fall in none of them, so the sum is the share of members
predicting at least 0.01 in/hr, which can differ from another forecast's
overall precipitation probability.

**Does it work outside the US?** Yes. Forecasts and ensembles are
global; the US National Weather Service is only one of the fallbacks.

**Is my location tracked?** No. There is no backend, account, or
analytics. Coordinates are rounded before storage and every request, and
saved places live only in your browser.

## Contributing

Contributions are welcome. Please read the
[contributing guide](CONTRIBUTING.md) before opening a pull request.

Keep changes focused, preserve the Light / Med / Heavy breakdown, and
check the layout on phone-sized screens.

See the [changelog](CHANGELOG.md) for release history.

## Security

Please report vulnerabilities through
[GitHub private vulnerability reporting](https://github.com/kp2828/hourly-rain-odds/security/advisories/new).
Avoid including personal data in reports.

See [SECURITY.md](SECURITY.md) for supported versions and reporting details.

## License

Hourly Rain Odds is proprietary software. Copyright (c) 2026 Kevin Pastorello, all rights reserved. No license is granted to use, copy, modify, or distribute the code; see [LICENSE](LICENSE).

Weather and location data remain subject to their respective providers'
licenses and terms.
