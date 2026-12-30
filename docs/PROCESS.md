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

Since version 171 `index.html` is the rewritten app, locked to the themes None
and Kids. It is built in the owner's private repo. Never edit it here, and never
build it from `src/`, which is the old app (version 170). Then run:

    node tools/check.js

It runs every check GitHub runs on a pull request:

| Check | What it protects |
| --- | --- |
| `tools/static-check.js` | Scripts parse, one version everywhere, the page matches `version.json`, only known services |
| `tools/audit.js` | Size, unused styles, required files |
| `tools/core-test.js` | Old app: odds math, hours, parsing |
| `tools/vectors.js --check` | The Swift test values still match the old app |
| `tools/sw-test.js` | Offline and slow-network page opening |
| `devkit/run.js` | The old app, then the shipped page (`devkit/new-app.js`), at six phone widths with fixed sample weather |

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

Build the new page in the private repo and copy `index.html`, `sw.js`,
`version.json` and `manifest.webmanifest` here, all four from the same build.
Add a changelog heading with the same number, and write what changed and why.
Run `node tools/check.js` and commit.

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

A copy of version 171 or newer in Muse looks for updates on this address. An
older copy does not: give Muse the released `index.html` once.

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

**Back to the old app (version 170):** revert the pull request of version 171,
and before it any newer release. Tested on Dec 30, 2026 in Chrome with fixed
sample weather: places and settings stay, also offline.

Rolling back Version 166 to 165 also brings back the old check that fails when
the built-in forecast is expired. `validate` will be red then. The page is fine.

## GitHub Actions

| Action | Runs on | If it is red |
| --- | --- | --- |
| `validate` | Every pull request and push to `main` | Run `node tools/check.js` and fix what it names |
| `layout-check` | Changes to the page or `devkit` | Same; add `--shots` to see the screens |
| `live-check` | Page changes reaching `main`, or by hand | Look at the `pages build and deployment` run, then rerun it |

## Upkeep

- **Each release:** glance at the Actions tab. Red on `main` gets fixed first.
- **Monthly:** Dependabot opens pull requests for updates to GitHub Actions and
  the minifier. Merge them when green. Only the old app uses the minifier.
- **When odds go missing for hours:** check Open-Meteo's status and model names
  before changing code.
