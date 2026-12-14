# Hourly Rain Odds — security policy

This is a static single-page app. It has no server, no database, no
accounts, and no secrets. The page fetches public forecast data in the
browser (Open-Meteo, NWS, MET Norway, BigDataCloud, Nominatim) and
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
- The Muse-hosted public link (a static snapshot of the same build;
  report issues against this repository).
