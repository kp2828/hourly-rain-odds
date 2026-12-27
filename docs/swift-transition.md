# Swift / iOS Transition Prep

Written Dec 15, 2026 against web Version 115, updated for Version 166. Goal: a native port that never disagrees with the web app, with no re-litigation of product decisions.

## Parity contract

- `docs/swift-parity-vectors.json`: golden vectors generated from the web core by `node tools/vectors.js`, and checked on every change (config constants, band counting incl. edges, location normalization and coordinate rounding, exact API URLs, odds completeness states, plain chance of rain, timezone hour labels). Swift unit tests must reproduce every vector exactly before any UI work is judged.
- Bands: Light 0.01 to under 0.1 in/hr, Med 0.1 to 0.3, Heavy over 0.3, liquid-equivalent including snow. Pooled ICON + UKMO + ECMWF + GFS ensemble members (v116, Dec 16, 2026), equal weight, denominator valid members, whole-percent rounding.
- Coordinates rounded to 2 decimals before storage and every request. Precise GPS never stored or sent. This is a privacy invariant, not an implementation detail.
- Fallback chain Open-Meteo, then NWS, then MET Norway. Empty responses continue the chain. Partial ensemble disclosed. Hours without ensemble odds show the provider's own chance of precipitation, labelled and never split into bands; it comes from the value stamped one hour later, like the amount. Cache 20 min TTL, LRU 8, per-host breaker, retry 5/10/20 min.
- Location behavior: open on current location, saved Default as instant placeholder and fallback, denied permission stops auto-asking until manual tap, user pick beats late GPS fix, shared-link place wins.
- Errors plain language naming the service. Never blank; last good data stays, stale data labeled with timestamp and age.

## Architecture mapping

| Web | Swift |
|---|---|
| `hro-core` IIFE (pure, Node-tested) | `RainOddsCore` Swift package, no UIKit/SwiftUI imports, unit-tested against parity vectors |
| UI script (DOM render, diffing rows) | SwiftUI views; Grid and Hourly as two presentations of one view model |
| localStorage `hro.*` keys | App Group UserDefaults (shared with widget) |
| Saved forecast in localStorage (built-in forecast removed in v166) | Last-good cache |
| Service worker offline shell | Native offline cache; no equivalent needed |
| URL hash settings/share | Universal links with same query parameters (`lat`, `lon`, `tz`, `t`, `v`, `th`, `cols`) so web and native links interoperate |
| CSP connect-src allowlist | App Transport Security exceptions: none needed, all 8 hosts are HTTPS; keep the same host allowlist in code review |

## Decisions to make before building

1. Distribution: TestFlight (needs Apple Developer account, $99/yr) vs sideloading (free, 7-day resign, friend friction) vs App Store. This decides signing, bundle ID, and whether the friend gets updates.
2. Build machine: GitHub Actions macOS runners (blind iteration) vs headless Mac mini over SSH (Claude/Codex run Xcode locally, simulator screenshots). Mini is the quality option.
3. Widget scope: next 6 hours Light/Med/Heavy is the obvious v1. Notifications: rain onset within 2 hours above a Med threshold, opt-in only.
4. Minimum iOS version: iOS 17 covers Kevin's iPhone 15 and modern SwiftUI; nothing in the design needs newer.

## Risks and mitigations

- Ensemble member counts change upstream (ICON 40, UKMO 18, ECMWF 51, GFS 31 incl. controls, measured Dec 16, 2026): never hardcode counts; denominator is always valid members received. Parity vectors pin the math, not the counts.
- Open-Meteo free tier terms: no key, attribution required. Keep About and sources screen identical to web.
- Background refresh limits on iOS: widget timeline reloads are budgeted; design widget to show data age honestly rather than pretend live.
- Location permission denial path must be tested on device; it is the v114 behavior most likely to regress in a port.
- Timezone and DST: hour labels, date line, half-hour zones are in parity vectors; add a device test at UTC+14.

## What not to port

- Pinch-zoom lock (web-only decision), service worker, minification pipeline, Muse Space/public-link machinery.
- No backend, no accounts, no analytics, no app-level encryption of public weather data. Transport TLS with hybrid post-quantum key exchange is handled by iOS and the servers.
