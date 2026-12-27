# Process: from change to live

One path for everyone, human or AI. `main` is always what is live.
The owner decides what goes in a release and when it merges.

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

It builds `index.html` and runs every check GitHub runs on a pull request:

| Check | What it protects |
| --- | --- |
| `tools/static-check.js` | Scripts parse, one version everywhere, `index.html` is built from the source |
| `tools/audit.js` | Size, unused styles, required files |
| `tools/core-test.js` | Odds math, hours, parsing |
| `tools/vectors.js --check` | The Swift test values still match the app |
| `tools/sw-test.js` | Offline and slow-network page opening |
| `devkit/run.js` | The page at six phone widths, with fixed sample weather |

- Checks use sample weather from `devkit/mock.js`, never live services.
  Repeated live calls can hit Open-Meteo's limit and hide the odds for you too.
- A bug fix gets a test that fails without the fix.
- If the Swift values fail after an intended change to the odds or web
  addresses, run `node tools/vectors.js` and review the difference.
- To see screenshots, make a folder and run
  `node devkit/run.js --shots that-folder`.
- For anything visual, also look on a real phone.

## 3. Update the docs

In the same pull request, when they are affected:

| If this changes | Update |
| --- | --- |
| What the app shows or does | `README.md`, the About text in the app |
| A service the app contacts | Privacy in `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, the About text, the page's `connect-src` list |
| Commands, checks or steps | This file, `AGENTS.md` |
| Colors or logo | `BRAND.md` |

## 4. Prepare a release

    node tools/bump.js 167

This sets the version in the source and `sw.js`, and adds a changelog
heading. Write what changed and why. Run `node tools/check.js --build` again
and commit. The `sw.js` version must change each release, or phones keep old
icons and the old saved page.

Batch small changes into one release instead of shipping each one.

## 5. Pull request and merge

Push the branch and open a pull request. `validate` and `layout-check` must be
green. Once the owner says yes, merge with a merge commit (not squash), so one
revert undoes the whole release. Then delete the branch.

## 6. Tag and confirm live

    git switch main
    git pull
    git tag -a v167 -m "Version 167"
    git push origin v167
    node tools/verify-live.js 10

GitHub Pages publishes `main` in a minute or two. `verify-live` waits up to 10
minutes and passes only when the live files match exactly. The `live-check`
action does the same after each release. Never move or delete a release tag.

Muse's copy does not update itself. Give Muse the released `index.html`.

## 7. Roll back

Easiest: open the release's pull request on GitHub, click **Revert**, and merge
the pull request that creates.

Or from the repo folder. This is the one time a direct push to `main` is fine:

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

## GitHub Actions

| Action | Runs on | If it is red |
| --- | --- | --- |
| `validate` | Every pull request and push to `main` | Run `node tools/check.js` and fix what it names |
| `layout-check` | Changes to the page or `devkit` | Same; add `--shots` to see the screens |
| `live-check` | Page changes reaching `main`, or by hand | Look at the `pages build and deployment` run, then rerun it |

A pull request that changes the source without rebuilding `index.html` gets a
warning, not a failure. On `main` it fails.

## Upkeep

- **Each release:** glance at the Actions tab. Red on `main` gets fixed first.
- **Monthly:** Dependabot opens pull requests for updates to GitHub Actions and
  the minifier. Merge the Actions ones when green. For the minifier, run
  `node tools/check.js --build` on its branch and commit `index.html` if it
  changed, as part of a normal release.
- **When odds go missing for hours:** check Open-Meteo's status and model names
  before changing code.
