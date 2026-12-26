# Process: from change to live

One path for everyone, human or AI. `main` is always what is live.

## Set up once

Install Node 22 or newer, Git and Chrome. Then, in the repo folder:

    npm ci --prefix tools

## 1. Branch

    git switch main
    git pull
    git switch -c fix/short-name

One topic per branch. Never commit straight to `main`.

## 2. Change and test

Edit `src/hourly-rain-odds.html`, never `index.html`. Then run:

    node tools/check.js --build

It builds `index.html` and runs every check GitHub runs:

| Check | What it protects |
| --- | --- |
| `tools/static-check.js` | Scripts parse, one version everywhere, `index.html` is built from the source |
| `tools/audit.js` | Size, unused styles, required files |
| `tools/core-test.js` | Odds math, hours, parsing |
| `tools/sw-test.js` | Offline and slow-network page opening |
| `devkit/run.js` | The page at six phone widths, with fixed sample weather |

- Checks use sample weather from `devkit/mock.js`, never live services.
  Repeated live calls can hit Open-Meteo's limit and hide the odds for you too.
- A bug fix gets a test that fails without the fix.
- To see screenshots: `node devkit/run.js --shots some-folder`
- For anything visual, also look on a real phone.

## 3. Prepare a release

    node tools/bump.js 167

This sets the version in the source and `sw.js`, and adds a changelog
heading. Write what changed and why. Run `node tools/check.js --build` again
and commit. The `sw.js` version must change each release, or phones keep old
icons and the old saved page.

Batch small changes into one release instead of shipping each one.

## 4. Pull request and merge

Push the branch and open a pull request. `validate` and `layout-check` must be
green. The maintainer merges with a merge commit (not squash), so one revert
undoes the whole release.

## 5. Tag and confirm live

    git switch main
    git pull
    git tag -a v167 -m "Version 167"
    git push origin v167
    node tools/verify-live.js 10

GitHub Pages publishes `main` in a minute or two. `verify-live` waits up to 10
minutes and passes only when the live files match exactly. The `live-check`
action does the same after each release. Never move or delete a release tag.

## 6. Roll back

    git switch main
    git pull
    git log --merges --oneline -5
    git revert -m 1 MERGE_ID
    git push
    node tools/verify-live.js 10

Use the ID of the merge to undo. Phones switch on the next open with a good
connection. `sw.js` goes back too, so its saved copy is replaced as well. On a
slow connection a phone may open the newer saved page once more first. Saved
places and settings are not touched.

Rolling back Version 166 to 165 also brings back the old check that fails when
the built-in forecast is expired. `validate` will be red then. The page is fine.

## Upkeep

- **Each release:** glance at the Actions tab. Red on `main` gets fixed first.
- **Monthly:** Dependabot opens pull requests for GitHub Actions updates.
  Merge them when green.
- **Every few months:** `npm outdated --prefix tools`. If the minifier is
  updated, rebuild and commit `tools/package-lock.json` in the same release.
- **When odds go missing for hours:** check Open-Meteo's status and model names
  before changing code.
- **Copies elsewhere:** Muse's copy does not update itself. Give Muse the
  released `index.html`.
