# Contributing

## Branches

- `main`: released versions only. Nothing is pushed to it directly.
- `develop`: the default branch, where finished work lands.
- `feature/<name>`, `fix/<name>`, `chore/<name>`, `docs/<name>`: one branch per change, cut from `develop`.
- `chore/release-<version>`: prepares a release (version and changelog) before it goes into `main`.

## Pull requests

1. Open the pull request against `develop` and fill in every section of the template.
2. Describe the problem, the change and how it was tested. Add screenshots for anything visual.
3. All checks must pass before merging.
4. Merge with a merge commit so the history shows each pull request.

## Commit messages

Conventional Commits, checked by commitlint: `feat(inventory): add near-expiry alerts`, `fix(frame): keep the slide inside small windows`, `docs: update the README`.

## Releases

1. `chore/release-<version>` from `develop`: set the version in `package.json` and add a `CHANGELOG.md` section.
2. Pull request into `develop`, then a release pull request from `develop` into `main` titled `release: v<version>`.
3. Annotated tag `v<version>` on `main` and a GitHub release with the changelog section.

## Rules for the demos

- Made-up people, businesses and data only. No real company names, data or screenshots.
- Each demo keeps its own brand, type pairing, colours and signature motion; no two demos share them.
- Every animation is short and has a purpose, and reduced motion turns movement off.
- Everything clickable shows hover, press and focus states and works with a keyboard.
- Slide views are exactly 1920 x 1080 and carry no project label.
