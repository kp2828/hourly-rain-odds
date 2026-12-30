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

</p>

<p align="center">
  <a href="https://github.com/kp2828/hourly-rain-odds/actions/workflows/validate.yml"><img src="https://github.com/kp2828/hourly-rain-odds/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="https://github.com/kp2828/hourly-rain-odds/actions/workflows/layout-check.yml"><img src="https://github.com/kp2828/hourly-rain-odds/actions/workflows/layout-check.yml/badge.svg" alt="Layout check"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-proprietary-red.svg" alt="Proprietary license"></a>
</p>

<p align="center">
  <strong>48 hours</strong> · <strong>3 intensity bands</strong> · <strong>four forecast ensembles</strong> · <strong>no account, no tracking</strong>
</p>

<p align="center">
  <img src="assets/hero.jpg" alt="A cloud over a city at night with yellow, orange, and red rain strokes for light, medium, and heavy precipitation" width="100%">
</p>

<table align="center">
  <tr>
    <td align="center"><img src="assets/demo.gif" alt="Live demo: scrolling 48 hours, hourly cards, settings" width="300"><br><sub>Grid, hourly cards, settings</sub></td>
    <td align="center"><img src="assets/screenshot-dark.png" alt="Hourly Rain Odds in dark mode showing hourly Light, Med, and Heavy precipitation odds alongside weather conditions" width="300"><br><sub>48 hours at a glance (sample weather)</sub></td>
  </tr>
</table>

<p align="center">
  <a href="assets/demo.mp4">Watch the demo video</a>
</p>

## How hard is it going to rain?

A 60% chance of rain can mean very different things for a walk, a bike ride,
or an outdoor event. Knowing how hard it might rain can change which hour
you choose.

| Hour | Light | Med | Heavy | Total |
| --- | ---: | ---: | ---: | ---: |
| 9 AM | 50% | 10% | 0% | 60% |
| 3 PM | 10% | 10% | 40% | 60% |

Same total. Very different hours. Hourly Rain Odds shows the split for
each of the next 48 hours, so you can pick the better time to head outside.

[Open Hourly Rain Odds](https://kp2828.github.io/hourly-rain-odds/)

## What it shows

- **Light, Med, and Heavy odds** for every hour, as bars and percentages
- **When precipitation starts**, with 15-minute detail under the onset hour
- **Rate and type**: rain, drizzle, snow, sleet, thunderstorms
- **Temperature, feels-like, humidity, wind, and gusts** alongside the odds
- **Grid or hourly cards**, light or dark
- **Two looks**: None, or Kids with animated scenes for the weather, the sky
  and holidays
- **Critical weather warnings** from the National Weather Service, if you turn
  them on (US only)
- **Your places**: opens on your current location, with saved favorites
  one tap away

## How the odds work

Each hour, forecast members from four weather ensembles (DWD ICON,
UK Met Office, ECMWF, and NOAA GFS, via Open-Meteo) are counted into three intensity bands:

| Band | Precipitation rate |
| --- | --- |
| Light | At least 0.01 but less than 0.1 in/hr |
| Med | 0.1 through 0.3 in/hr |
| Heavy | More than 0.3 in/hr |

60% Heavy means about 60% of ensemble members forecast heavy
precipitation that hour. Bands are mutually exclusive, so they can add
up to less than 100% when some members predict dry or trace conditions.
Amounts are liquid-equivalent, including snow.

If the ensembles cannot load, each hour shows the forecast's own chance of
rain instead. It is labelled, and it is never split into bands. A dash
means unknown.

## Privacy

No accounts, no analytics, no tracking, no backend. Coordinates are
rounded to 2 decimal places before storage and every request; precise
GPS is never stored or sent. Saved places and preferences stay in your
browser.

The app contacts these services directly, and like any website they can
see your IP address:

| Service | What for | What it gets |
| --- | --- | --- |
| Open-Meteo | Forecast and odds | Rounded coordinates |
| Open-Meteo geocoding | City search | What you type |
| US National Weather Service, MET Norway | Backup forecast, and warnings if you turn them on | Rounded coordinates |
| BigDataCloud, then OpenStreetMap Nominatim | Naming your current location | Rounded coordinates |
| GitHub Pages | The app itself and its newer versions | Nothing extra |
| ipwho.is | Estimating your city, only if device location fails or is denied | Your IP address |

Weather data: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0),
[US National Weather Service](https://www.weather.gov/documentation/services-web-api),
[MET Norway](https://api.met.no/) (CC BY 4.0). Place names may include data
© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

## Development

One HTML file, no framework. [CONTRIBUTING.md](CONTRIBUTING.md) has the rules,
[docs/PROCESS.md](docs/PROCESS.md) the path from change to live, and
[CHANGELOG.md](CHANGELOG.md) the history. AI agents start at
[AGENTS.md](AGENTS.md).

## License

Proprietary. Copyright (c) 2026 Kevin Pastorello, all rights reserved.
No license is granted to use, copy, modify, or distribute this software
or its code. See [LICENSE](LICENSE).
