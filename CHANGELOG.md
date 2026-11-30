# Changelog

All notable changes to this project are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- The portfolio frame: a dark gallery home page whose tiles show a live, scaled render of each demo lit in its client's brand colour; a project page with a drag-to-compare before-and-after slider, the problem story (who it hurts, when it hurts, what it costs) and the working demo; one email contact button.
- Slide views at 1920 x 1080, scaled and centred to fit any window, with next and previous by link or arrow key, and an All slides page listing every slide.
- `pnpm slides` saves every slide as an exact 1920 x 1080 PNG, captured only after fonts and animations have settled.
- A fixed demo date, so dates in the demos never go stale.
- Repository setup: React, Vite, TypeScript and Tailwind CSS; Biome, Lefthook and commitlint; Vitest and Playwright with axe; continuous integration on a self-hosted runner; pull request and issue templates; the design and the build plan in `docs/`.
