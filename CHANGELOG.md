# Changelog

All notable changes to Hourly Rain Odds. The version line in the page
(Settings, at the bottom) starts with the number here. The live page and
`main` are always the same version.

## [171] - 2026 Dec 30

- The page is now the rewritten app, with two themes: None and Kids. It
  starts on Kids. Why: it has the new header and settings and many fixes,
  and carrying them over one by one would build the same app twice.
- New: a Precip column with the whole chance, lower rows, a place for
  themes in Settings, and optional warnings from the National Weather
  Service, off until asked for.
- Saved places, the default place and display settings carry over.
- The app looks for a newer version on this address and opens it by itself.
- The old app stays whole in `src/` and under the tag `v170`. Going back is
  one revert: see "Roll back" in `docs/PROCESS.md`.

## [170] - 2026 Dec 28

- The big words in the header name what is falling. Snow, sleet, freezing
  rain, drizzle and thunderstorms keep their own name when an amount is
  known. Why: any amount turned them into "Light rain".
- Something wet of an unknown kind says "Precipitation" at 35 degrees or
  less, like the grid. Why: it is not known to be rain. Rain keeps its words.

## [169] - 2026 Dec 28

- Easter eggs show their colors, and the Groundhog Day street is whole on
  the third day. Why: a helper picture made for the first time inside a
  clipped shape came out wrong and stayed wrong.

## [168] - 2026 Dec 28

- New header scenes for rain, snow, storms, sky, holidays and New York
  days, with people, animals and streets. Why: the old drawings were
  sparse, and rain and snow were only falling dots and lines.
- Rain and snow scenes follow the strength: light, medium or heavy.
- Weather, sky and holiday effects start on for everybody, once, also
  where one had been switched off. The switches in Settings work as
  before, and Reset display turns all three on.
- Scenes slow down after 20 seconds without a touch, to save battery.
- The page grows from 56 to about 118 KB compressed. It is still one file
  that works offline.
- 167 was live for a short time with a new name and was taken back, so its
  number is not used again.

## [166] - 2026 Dec 26

Repairs only. The look, odds math and features are otherwise the same.

- When the detailed odds cannot load, each hour shows the forecast's own
  chance of rain, labelled as simpler and not split into Light, Med and
  Heavy. Why: it was already downloaded, and dashes hid it. Hours with no
  chance either still show dashes.
- A slow connection opens the saved page after 3 seconds. Why: it could
  hang even with a saved copy. A late answer still updates that copy.
- Removed the built-in Hoboken forecast and its re-bake tool. Why: it
  covered one city and expired 48 hours after each release. A first open
  shows a loading message, then a clear message if loading fails.
- Removed the check that failed every push once that forecast expired.
- A missing current rain amount stays unknown. Why: it was read as 0,
  which hid the "per hour now" line. A real 0 is still 0.
- Removed unused code, and functions that existed only for tests.
- One command runs every check, with sample weather instead of live
  calls. `docs/PROCESS.md` covers change, test, release, rollback and
  upkeep, and `AGENTS.md` gives AI agents the rules. Why: checks differed between machines and depended on live
  services.
- Docs brought up to date: every service the app contacts, brand colors,
  Swift reference values, README screenshot.

## [165] - 2026 Dec 25

- Remove Below 20 percent verdict, dry header stays clean

## [164] - 2026 Dec 24

- No zero rain rate in header, city name fallback

## [163] - 2026 Dec 24

- Remove holiday glow panels, feather remaining regional scenes

## [162] - 2026 Dec 24

- Blend regional effect scenes into header, no brown panel

## [161] - 2026 Dec 24

- Keep rain amount together

## [160] - 2026 Dec 24

- No possible while precipitating

## [159] - 2026 Dec 24

- Clean disconnected copy

## [158] - 2026 Dec 24

- Remove model detail line

## [157] - 2026 Dec 24

- Current rain rate label

## [156] - 2026 Dec 24

- Reconcile current rain label

## [155] - 2026 Dec 24

- All effects mockup parity audit

## [154] - 2026 Dec 24

- Christmas Eve mockup parity

## [153] - 2026 Dec 23

- Remove source callout

## [152] - 2026 Dec 23

- Quiet normal refresh

## [151] - 2026 Dec 22

- Occasional meteors

## [150] - 2026 Dec 22

- Performance tech debt pass

## [149] - 2026 Dec 22

- Astra audit fixes performance workflow

## [148] - 2026 Dec 21

- Revised holidays approved

## [147] - 2026 Dec 21

- Regional and NYC effects incorporated

## [146] - 2026 Dec 21

- Regional and NYC effects

## [145] - 2026 Dec 21

- Christmas Eve stockings fireplace

## [144] - 2026 Dec 21

- Christmas Eve mistletoe, New Years Eve countdown

## [143] - 2026 Dec 21

- Disable golden and blue hour

## [142] - 2026 Dec 20

- Remove Easter eggs settings row, 69 always

## [141] - 2026 Dec 20

- Category toggles Weather Sky Holidays, Easter always

## [140] - 2026 Dec 20

- Meteor label, fireworks, July4 party, Jason, Columbus ship

## [139] - 2026 Dec 20

- St Patrick beer mugs, Halloween pumpkin orange black

## [138] - 2026 Dec 20

- Graphics upgrade: sky, groundhog, Easter, bats, lights, cat

## [137] - 2026 Dec 20

- Effects feedback: remove overcast/fog, add approved concepts

## [136] - 2026 Dec 20

- Overcast/fog subtle, no temp cutout box

## [135] - 2026 Dec 20

- Current label, never approximate

## [134] - 2026 Dec 20

- CSS sticky day headers, remove JS date bar; Astra robust review fixes

## [133] - 2026 Dec 20

- Day header stays locked across day boundary

## [132] - 2026 Dec 20

- Fix ensemble member aliases: 140 members not 18

## [131] - 2026 Dec 20

- Fix sticky date bar showing future day at top

## [130] - 2026 Dec 20

- Current location shows city name (reverse geocode restored)

## [129] - 2026 Dec 20

- Astra whole-project rewrite; solstice/equinox names; exact-date holiday marks

## [128] - 2026 Dec 20

- Astra audit fixes: effects sync, mappings, lightning, fog/overcast, focus trap

## [127] - 2026 Dec 20

- Effects default off: ignore test-saved On

## [126] - 2026 Dec 20

- Fix effects saved-on ordering bug

## [125] - 2026 Dec 20

- Seasonal effects toggle, default off

## [124] - 2026 Dec 19

- Accessibility: sheet focus trap, chip touch targets; Swift vectors refresh

## [123] - 2026 Dec 19

- Audit fixes: reload location, generation token, watchdog cancel, tz, cooldown scope

## [122] - 2026 Dec 18

- Lighter: external apple-touch icon

## [121] - 2026 Dec 18

- Current location label for IP fallback

## [120] - 2026 Dec 18

- IP approximate location fallback, online recovery

## [119] - 2026 Dec 18

- Hard fetch deadlines, XHR fallback, labeled saved rows

## [118] - 2026 Dec 18

- Fresh baked fallback (desktop stall fix)

## [117] - 2026 Dec 16

- Holiday name and icon prominent in grid date header

## [116] - 2026 Dec 16

- Four ensembles (ICON, UKMO, ECMWF, GFS); Tonight label fix

## [115] - 2026 Dec 15

- Post-production batch: CSP lockdown, CI layout fix, release invariants, security pass

## [114] - 2026 Dec 15

- Open on current location by default, Default place as fallback

## [113] - 2026 Dec 14

- Astra fixes, README redo, cloud brand

## [112] - 2026 Dec 14

- Codex refined brand: flat droplet mark, icon set, social card

## [111] - 2026 Dec 14

- Codex README redo integrated, issue templates

## [110] - 2026 Dec 14

- Codex repo review: docs accuracy, CI hardening, social meta, SW cache prefix

## [109] - 2026 Dec 14

- Post-production phases: SW hardening, ARIA roles, keyboard reorder, failure injection, calibration

## [108] - 2026 Dec 14

- Audit batch: dead CSS removed, 30px column pills, SW cache versioning, CI audit, DST tests

## [107] - 2026 Dec 14

- Umbrella whenever verdict says rain now

## [106] - 2026 Dec 14

- Umbrella shows whenever raining now

## [105] - 2026 Dec 14

- Grid/Hourly vertical stack toggle, rounded, right aligned

## [104] - 2026 Dec 14

- Toggle as rounded pill aligned to right edge (A2), not docked

## [103] - 2026 Dec 14

- Header: toggle docked flush right, condition never truncates, centered grid labels, fluid sizing

## [102] - 2026 Dec 14

- Optimizations: service worker, dns-prefetch, minified shipping build

## [101] - 2026 Dec 14

- New brand: droplet-and-bars logo, favicon, home screen icon, manifest, social card

## [100] - 2026 Dec 11

- Use my current location in Change page: save where you are as a favorite place

## [99] - 2026 Dec 11

- Lock settings sheet height; pages scroll internally so expanding suggestions never resize or jump the sheet

## [98] - 2026 Dec 11

- My locations submenu: 3 places, checkmark default, drag reorder, grandma-easy change page; Set panel retired

## [97] - 2026 Dec 11

- Always update on open: no saved-at message, no cache-hit shortcut

## [96] - 2026 Dec 11

- Lucide gear icon top-right-most; Easter eggs: Nice. at 69, umbrella verdict over 80% Light odds, Midnight rain

## [95] - 2026 Dec 11

- Settings bottom sheet: gear button, Temp/Feels full swap, View, Appearance System/Dark/Light, Hum/Wind column toggles, reset and clear; settings persist and ride in the link; header order fix

## [94] - 2026 Dec 11

- Temp/Feels grid toggle: tap the Temp header to switch the column to feels-like, choice persists

## [93] - 2026 Dec 11

- Dual-model audit fixes: Nominatim fallback, empty-response chain, ensemble coverage honesty, core unit tests, re-baked fallback

## [92] - 2026 Dec 9

- Clock-skew warning removed. It was a false positive: Open-Meteo current.time is the top of the current hour, so it lags the device clock by up to 59 minutes and tripped the 10-minute threshold most of the time. Kevin's clock was never off. Removed the skew computation and the warning

## [91] - 2026 Dec 9

- Share button removed for now, per Kevin. Removed the share button, the share toast, the toast helper, and the whole share handler (file share plus text fallback). Refresh is now the only top-right button. The share code stays in git history (v83-v90) for when we come back to it

## [90] - 2026 Dec 9

- Shared html file is now close to source size. It was serializing the live DOM with all 48 rendered grid rows and chits, about 210KB. The share now strips the rendered forecast from a clone before serializing, so the file is about 148KB, and the page re-renders on open from baked data or a live fetch

## [89] - 2026 Dec 9

- Share button now shares the html file itself (hourly-rain-odds.html, built from the live document) instead of just a link. If file sharing is not supported or fails, it falls back to the forecast text with the url as its last line

## [88] - 2026 Dec 9

- Share no longer passes data.url alongside the url in the text. iOS appends the url to the text when sharing, so passing both put the same link in twice. The url now appears exactly once, as the last line of the shared text

## [87] - 2026 Dec 9

- Share url now falls back to the public link for any non-http(s) non-file page, not just inside an iframe. v86 only fixed the iframe case; if the app loads the page top-level with a custom scheme, v86 still dropped the url. Tested in Chrome: top-level blob:, iframe blob:, top-level http, and top-level file:// all behave correctly

## [86] - 2026 Dec 9

- Share url no longer gated on location.href being http(s) inside the iframe. The Muse gateway url is not http(s), so v85 added no url on the phone. Inside an iframe the share now always uses the public link; top-level http(s) still uses location.href; top-level file:// stays text only

## [85] - 2026 Dec 9

- Share text now includes the page url as the last line, so the link is visible in the shared message and in any paste of it, not only as a link preview that some apps and pastes drop. The clipboard fallback no longer appends the url a second time. Baked fallback data re-baked to Dec 9-11

## [84] - 2026 Dec 8

- Share fallback now appends the page url to the copied text, so when navigator.share is unavailable or rejects and the page falls back to copying, the link still travels instead of text only. The share itself still sends title, forecast text, and url via navigator.share

## [83] - 2026 Dec 8

- Share button now calls navigator.share directly instead of gating on navigator.canShare, which on iOS could return false for a url payload and drop the link, falling back to text-only copy. The share now includes the title, forecast text, and url; if share() rejects it still falls back to copying the text

## [82] - 2026 Dec 8

- Toggle made quieter and more standard: active Grid/Hourly segment now uses a subtle translucent background instead of strong blue, and the toggle is 30px tall to match the temperature line, so it stops competing with the weather info

## [81] - 2026 Dec 8

- Header rearranged: Grid/Hourly toggle moved down to the temperature row (right side) and Refresh/Share are the only buttons in the top-right, so the city name row has room for 'New York City' plus the 'current' tag on one line at full size. The 'current' tag is also hidden when the location name is the 'Current location' placeholder

## [80] - 2026 Dec 8

- Header now-line aligns on the text baseline so Feels and Clear sit on the same line instead of being center-aligned

## [79] - 2026 Dec 8

- Header shows the full city name (San Francisco, New York City, Hoboken) instead of the chip abbreviation; Muse app Space optimization: fluid wrap up to 720px, 36px tap targets, 11px labels

## [78] - 2026 Dec 8

- Third default location is now San Francisco (SF on the quick bar) instead of Orlando

## [77] - 2026 Dec 8

- Share URL fix for the Muse artifact: inside the iframe location.href is an internal gateway URL, so the share payload uses the public link there and location.href when top-level on http/https

## [76] - 2026 Dec 8

- Plain-language errors and offline backstops; minutely_15 folded into main forecast call (one fewer request); geocoding and geolocation errors say why; reverse-geocode failure caught; device clock skew warning

## [75] - 2026 Dec 8

- Top-10 fixes: BREAKER in error catalog, current-hour strip label uses amount band, Nominatim geocoding fallback, share includes page URL, current hour grid/chit/header agree, small feels-like in header

## [74] - 2026 Dec 8

- Clean up About & sources: remove Diagnostics line and renderDiag, tighten credits

## [73] - 2026 Dec 7

- Fix applyGridBlocks NotFoundError that broke the Hourly chits on view switch

## [72] - 2026 Dec 7

- Structured error codes: stable e.code on every error, documented catalog, data-err on notes

## [71] - 2026 Dec 7

- Clear service-named error messages; do not misattribute post-paint errors to the rain odds

## [70] - 2026 Dec 7

- Do not revert live NWS data to the stale saved copy after a post-paint error; guard ensemble paint

## [69] - 2026 Dec 7

- Current-hour precipitation detail strip (no NOW label, thin, L/M/H bar, amount, easing/ending)

## [68] - 2026 Dec 7

- Changed-rows-only re-render, trim baked JSON, grid templates as CSS variables

## [67] - 2026 Dec 7

- Remove dead code: stampShort function and .amtrow CSS

## [66] - 2026-12-07

- **Rebuild the grid with CSS Grid divs, no HTML tables.** The Muse
  app webview's table-layout algorithm is the fault and neither fixed
  nor automatic table layout renders the columns correctly there. The
  v64 Diag proved the DOM is correct (all widths 393) while pixels
  show the pct columns compressed (0% centers 31px apart instead of
  53); only the tables are wrong, the footer divs render full-width.
  v65 (removed `table-layout:fixed`) did not fix the Muse app
  display. Header and body rows are now divs using CSS Grid with the
  same `grid-template-columns`, so header and body align by
  construction. No `syncHeaderCols`, no colgroup, no separate header
  table. Each cell gets an explicit `grid-column`, so hiding wind/hum
  (`display:none`) cannot shift the pct columns. The Diag line now
  measures the div grid and reports `pctGap` (spacing between the
  first row's pct cell centers) and `pctLast` (Heavy cell center).
  The test kit measures the div grid and checks the pct spacing, and
  passes all widths 320-430 in Chrome and WebKit with pctGap 53 at
  390px. No content, color, meter, or data change.

## [65] - 2026-12-07

- **Fix the narrow grid in the Muse app: remove
  `table-layout:fixed`.** The v64 Diag line proved the DOM layout is
  correct in the Muse app (`innerW=393`, `wrapW=393`, `boxW=393`,
  `bodyW=393`, `headW=393`, `syncRuns=11`, `syncBoxW=393`), yet pixel
  measurement of Kevin's screenshot shows the pct columns compressed
  (the three 0% centers are 31 CSS px apart instead of 53) while the
  footer div renders full-width and centered. Only the tables are
  wrong, so the fault is the table layout algorithm in the Muse app
  webview. The test kit reproduced a table-layout bug in desktop
  WebKit: at 320/360/375 the sticky header table renders wider than
  the viewport (393 at vw 360) even though its inline width and
  column widths sum to the viewport width. Removing
  `table-layout:fixed` fixes it in WebKit, and the test kit now passes
  all widths (320-430) in Chrome and WebKit. Wind/hum hiding switches
  from `visibility:hidden` to `display:none`, because
  `visibility:hidden` still occupies layout space in automatic layout
  (wind measured 34px at vw 360 instead of 0). No content, color,
  meter, or data change.

## [64] - 2026-12-07

- **Diagnostics, no layout change.** v63 still renders narrow in the
  Muse app, so guessing is over. Adds a `Diag` line in the About &
  sources footer that reports `innerW`, `docW`, `wrapW`, `boxW`,
  `bodyW`, `headW`, `dpr`, `syncRuns`, `syncBoxW`, and the viewport
  meta, updated after every render and header sync. The header sync
  records how many times it ran and the container width it used.
  Reading those numbers off Kevin's phone is the only way to get
  ground truth from the Muse app webview.
- **Dev/test kit.** `hidden_files/check/test-kit/` now has a Chrome
  sweep (`run.js`) and a WebKit sweep (`webkit-check.py`), both
  PASS/FAIL per width at 320/360/375/390/414/430, reading the on-page
  diagnostics. The WebKit sweep found a real header-table bug: at
  320/360/375 the sticky header table renders wider than the viewport
  (393 at vw 360) even though its inline width and column widths sum
  to the viewport width. Still under investigation; not Kevin's
  Muse-app symptom (his body table is narrow, header fits).
- **Layout-check workflow.** `.github/workflows/layout-check.yml`
  runs JS syntax checks and the Chrome width sweep on every push to
  main and on PRs touching `index.html`, failing the run on overflow
  or a grid that does not fill the viewport.

## [63] - 2026-12-07

- **Rebuild for the Muse app webview.** The rollback proved it: v53
  is also narrow/broken in the Muse app while rendering full-width in
  Safari and in desktop WebKit/Chrome, so the cause is not a v54-v62
  regression. It is the page's dependence on CSS container queries.
  The layout used `container-type:inline-size` on `.wrap` plus
  `@container phone (...)` breakpoints and `cqw` font units. Safari
  handles them, but the Muse app's webview sizes the container off
  the screen width, so the grid renders narrower than the screen and
  the Heavy column looks cut off. This rebuild removes the
  container-query dependency entirely: `.wrap` loses
  `container-type`/`container-name`; all four `@container phone`
  blocks become `@media` (viewport-based); all `cqw` units become
  `vw` (identical when the wrap fills the viewport; the `clamp()`
  bounds keep desktop sizes sane). Restores v62 plus this change. No
  content, color, meter, or data change. Verified no overflow at
  320-430px in Chrome and WebKit.

## [62] - 2026-12-07

- **Body table forced to container width.** Kevin confirmed v61 is
  loaded (footer says Version 61) and the Heavy column is still cut
  off; v61's CSS `max-width` did not fix it. The CSS diff v53 to v61
  shows nothing that should widen the table, so the cause is WebKit
  sizing the JS-built body table off its container on the `.pct-meter`
  `calc(100% + 10px)` overflow. `syncHeaderCols` already measures the
  container (`boxW`) and sets the header width from it; it now also
  forces the body table to that same px width (`bodyTab.style.width`
  and `maxWidth`), then re-measures the tds so the header cols match
  the corrected body. The header target is now `boxW`, not the body's
  measured width. Fixes the body whether WebKit sizes it too wide or
  too narrow. No content, color, or meter change. Verified no
  overflow at 320-430px in Chrome.

## [61] - 2026-12-07

- **Body table cut-off root cause.** Kevin's v60 screenshot proved it:
  the sticky header table ("Heavy" header) fits, but the body table's
  Heavy "0%" is still cut off. v59 added `max-width:100%` to
  `.ghead-tab` (the header) and that fixed the header. The body table
  is plain `.gtab` with `width:100%` and `table-layout:fixed` but no
  `max-width`, and WebKit stretches it wider than its container on
  unbreakable content (the `.pct-meter` is `width:calc(100% + 10px)`
  by design). `.gtab` now has `max-width:100%`, giving the body table
  the same constraint v59 gave the header. No content, color, or meter
  change. Verified no overflow at 320-430px in Chrome.

## [60] - 2026-12-07

- **v55 regression fix.** Kevin noted the page worked perfectly until
  recently. v55 changed dry hours from showing L34 M33 H33 (the `.num`
  class, 12px, weight 800) to L0 M0 H0 (the `.zero` class, 11.5px,
  weight 600). `.zero` now uses the same font-size (12px) and weight
  (800) as `.num`, keeping only the muted gray color, so a dry "0%"
  cell lays out identically to the previously-working non-zero cells.
  No value, color, or meter change. Verified no overflow at 320-430px
  in Chrome.

## [59] - 2026-12-07

- **Right-edge cut-off hardening.** Kevin reported the Heavy column
  and the Set chip clipped on the right on his iPhone. The layout is
  correct in Chrome at 320-430px (no overflow at any width), so this
  is defensive against a WKWebView measurement quirk: the sticky
  header table (`.ghead-tab`) now has `max-width:100%` so it can never
  exceed its container even if `syncHeaderCols` sets a stale px width,
  and `syncHeaderCols` clamps the measured body width to the tableBox
  clientWidth before applying it, so a transient over-wide measurement
  cannot stick.
- **Compact header.** Tighter vertical padding on `.apphead`
  (5px/6px to 3px/4px), h1 bottom margin removed, Now line gap 8px to
  6px and top margin 2px to 1px, sub top margin 2px to 1px, title row
  gap 10px to 8px, button row gap 5px to 4px. Header height 96.7px to
  90.7px at 390px. No content removed, no colors changed.

## [58] - 2026-12-07

- **Even Hourly chits.** A long type label (e.g. "Light rain ·
  0.63 in") made its chit both wider (the flex-basis grew with the
  label length) and taller (the label wrapped to two lines), so cards
  were uneven. The type label area (`.atype`) is now a fixed two-line
  height (min-height 35px, content vertically centered), so a one-line
  label like "Drizzle" and a two-line label occupy the same space, and
  the wet chit width is a fixed flex-basis of 84 instead of growing
  with the label length, so a long label wraps inside the fixed-height
  box at the bottom. Verified by a headless render: all 4 chits
  202px tall and 88.5px wide, all `.atype` boxes 35px, no overflow.

## [57] - 2026-12-07

- **Chit class unification.** The legacy Hourly-chit mapping
  `CHIT_CLS` used `mix` for Sleet and `storm` for Thunderstorm while
  every other path (AMT_CLS, .now-cond, .now-rate, .vtype) used
  `sleet` and `thunderstorm`. It now uses `sleet` and `thunderstorm`,
  with matching `.atype.sleet` and `.atype.thunderstorm` CSS rules in
  both themes. No color or behavior change: sleet stays purple
  #a78bfa (light #7c3aed), thunderstorm stays amber #fbbf24 (light
  #b45309). The `typeCls` comment is corrected: it serves only the
  sub verdict type; the header condition/rate uses AMT_CLS.
  Verified by a headless render: the sleet chit carries class
  `atype sleet` at rgb(167, 139, 250) and the thunderstorm chit
  `atype thunderstorm` at rgb(251, 191, 36), with no overflow.

## [56] - 2026-12-07

- **Full color review.** One canonical precipitation-type palette
  (from the grid caption) is now used everywhere a type is named:
  dark snow #e0f2fe, rain #38bdf8, drizzle #7dd3fc, sleet #a78bfa,
  thunderstorm #fbbf24 (light theme variants). The header Now line
  condition label and rate are colored by type, so "Drizzle
  0.04 in/hr" reads in drizzle light cyan and "Rain 0.28 in/hr" in
  rain cyan; the sub verdict type word is colored the same way. The
  Hourly chit type label colors are unified with the grid caption
  (Sleet was yellow in the chit, purple in the grid; now purple
  everywhere). Drizzle vs rain icons now differ by color: drizzle
  drops pale #a5d8ff, rain drops rain cyan #38bdf8. L/M/H numbers
  and bars, temp bands, wind bands, current tag, holiday callout,
  and notice were verified consistent and unchanged.

## [55] - 2026-12-07

- **Critical fix: dry hours showed 100% rain chance.** The `pct3`
  rounding helper forced L/M/H to sum to 100 even when no ensemble
  member predicted rain, so every dry hour showed L34 M33 H33, the
  "No rain likely" verdict could never appear, and the cumulative bar
  was full for dry hours. It now targets the rounded true total, so
  dry hours show 0/0/0 and partly wet hours show their true total.
  The baked fallback was recomputed from the live ensemble (inches).
- **Rain timeframe in the header.** The sub now shows a timeframe
  instead of the "starts ... in ~Xm" countdown: when it is raining,
  "[Type] now · until [end]" (e.g. "Rain now · until 7 AM"); when
  rain is expected, "[Type] [start]-[end]" (e.g. "Rain 2 PM-8 PM").
- **Label consistency.** Precipitation labels carry intensity
  everywhere (Light rain / Rain / Heavy rain / Drizzle), so the sub,
  grid caption, and Hourly chit agree with the Now line.
- Hourly chit NOW badge removed (the first chit is always now).
- 15-minute row labels its first wet slot "resumes" when it is
  already raining, "start" when it is dry.
- Share text says "Now:" when it is raining now, "Next rain:"
  otherwise.

## [54] - 2026-12-07

- Rain-start verdict fix: when it is raining right now, the sub says
  "[Type] now" (e.g. "Rain now") instead of reporting a future start.
  Kevin caught it at 1:40 AM ET: the Now line said "Light rain 0.04
  in/hr" while the sub said "Drizzle starts 2:15 AM · in ~34m". The
  onset logic found the next 15-minute wet slot and reported it as the
  start even though it was already raining in the current hour. The
  current hour is now checked first (wet = amt >= 0.01 in/hr or L/M/H
  total >= 20%); the future onset is only reported when it is dry now.

## [53] - 2026-12-06

- Independent audit (15 findings, 0 critical) addressed in full.
- **Header:** colored weather icon in the Now line, current temperature
  colored by the same bands as the grid, holiday/event callout pill that
  looks ahead 48 hours when today has no holiday.
- **Correctness:** minutely_15 "preceding 15 minutes" convention documented
  per Open-Meteo docs (the 15-minute offset is correct, not early);
  weather code now sampled at the hour start to match temperature;
  current-conditions amount no longer overridden from
  `current.precipitation` (a trailing sum, not a rate); L/M/H percentages
  use largest-remainder rounding so they sum to exactly 100.
- **Accessibility:** visually-hidden table header so screen readers can
  tell Light from Med from Heavy; view toggle buttons raised to 28px.
- **Share:** share text now includes current conditions and the next rain
  hour's L/M/H odds, and no longer shares a literal "Loading…".
- **Fallback:** fresh baked forecast (Dec 6-8); an expired saved copy now
  shows its most recent rows with an "hours old" warning instead of an
  empty grid.
- Dead code removed (data-cond attribute, summarize top/intensity,
  mockup banner check). Pinch zoom lock unchanged.

## [52] - 2026-12-06

- Header color and life: colored weather icon in the Now line, current
  temperature colored by temperature band, holiday/event callout pill for
  today. (Rolled into v53 before release; never published on its own.)

## [51] - 2026-12-06

- Compact Apple-style header: icon-only Refresh and Share, compact
  Grid/Hourly segmented toggle in the same row, Now line full width.
- Real current conditions: the page requests `current=` from Open-Meteo
  and overrides the current hour row with observed temperature, humidity,
  wind, gusts, code, and precipitation. "Updated" removed from the sub.

## [50] - 2026-12-06

- Prominent Now line (big temperature, condition, rate when wet) in the
  header; NOW badge on the first Hourly chit; iOS optimizations
  (viewport-fit, safe-area insets, no tap callout, no overscroll).

## [49] - 2026-12-06

- Current conditions in the header sub ("Now: Light rain · 0.06 in/hr");
  sub moved to full width below the title row.

## [48] - 2026-12-02

- Production release. Version line in About & sources. Header uses a
  JS-synced separate table (Safari cannot stick table elements); footer
  sources hidden behind a details element; current-location tag in dull
  yellow. GitHub repo created and merged to main.
