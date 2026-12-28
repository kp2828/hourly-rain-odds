# Curb Your Forecast — security policy

This is a static single-page app. It has no server, no database, no
accounts, and no secrets. The page fetches public forecast data in the
browser (Open-Meteo, NWS, MET Norway), names places with BigDataCloud or
Nominatim, estimates a city with ipwho.is if device location fails, and
stores preferences, favorites, and a saved forecast in the browser's
localStorage. It has no analytics or tracking code.

## Supported versions

Only the latest release on `main` (the GitHub Pages deployment) is
supported. Older tags are not patched.

## Reporting a vulnerability

Use GitHub private vulnerability reporting:
https://github.com/kp2828/hourly-rain-odds/security/advisories/new
Do not include personal data in the report. Expect an acknowledgement
within a week.

## What is out of scope

- The forecast data itself (third-party public APIs).
- The Muse-hosted public link (a separate copy that can be older than
  the latest release; report issues against this repository).
