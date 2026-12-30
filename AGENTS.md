# Instructions for AI agents

Applies to Claude, Muse, Codex and any other agent working in this repo.
Read [CONTRIBUTING.md](CONTRIBUTING.md) for the rules and
[docs/PROCESS.md](docs/PROCESS.md) for the steps. The short version:

- **Since version 171 `index.html` is the rewritten app, locked to the themes
  None and Kids.** It is built in the owner's private repo and copied here
  with `sw.js`, `version.json` and `manifest.webmanifest`. Never edit those
  four by hand, and never build them from `src/`.
- **`src/hourly-rain-odds.html` is the old app, version 170.** It is kept to
  go back to. Do not work on it unless the owner asks.
- **Never commit straight to `main`.** `main` is live. Branch, then open a
  pull request. The owner decides when it merges.
- **Never remove or replace the Light / Med / Heavy columns.** Do not change
  the odds math or the look unless the task asks for it.
- **No tracking, accounts, API keys, backend or extra runtime files.**
- **Unknown stays unknown.** Show a dash or say so. Never turn missing data
  into 0, and never present a guess as detailed odds.
- **Run `node tools/check.js` before every push.** A bug fix gets a
  test that fails without it.
- **Test with `devkit/mock.js`, not live weather calls.** Repeated calls hit
  Open-Meteo's limit and hide the odds for real users on the same network.
- **Saved data must survive.** Keep every `hro.*` storage key readable by the
  previous version, so a rollback works.
- **Update the docs in the same pull request** when behavior, data sources or
  steps change. Changelog entries say what changed and why.
- **Never move or delete a release tag.** Never put personal details in
  commits, issues or test data.
- Say plainly what you did not test. No automated check here covers a real
  iPhone or the Muse copy.
