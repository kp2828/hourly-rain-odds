# Hourly Rain Odds — security policy

This is a static single-page app. It has no server, no database, no
accounts, and no secrets. The page fetches public forecast data in the
browser (Open-Meteo, NWS, MET Norway) and stores only local preferences
(location, favorites, view, theme) in the browser's localStorage.

## Reporting a vulnerability

If you find a security issue, please open a private issue or contact the
maintainer directly rather than filing a public issue. Do not include
any personal data in the report.

## What is out of scope

- The forecast data itself (it comes from third-party public APIs).
- The Muse-hosted public link (it serves a static snapshot of the page).
