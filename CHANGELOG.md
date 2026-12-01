# Changelog

All notable changes to this project are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- The portfolio frame: a dark gallery home page whose tiles show a live, scaled render of each demo lit in its client's brand colour; a project page with a drag-to-compare before-and-after slider, the problem story (who it hurts, when it hurts, what it costs) and the working demo; one email contact button.
- Slide views at 1920 x 1080, scaled and centred to fit any window, with next and previous by link or arrow key, and an All slides page listing every slide.
- `pnpm slides` saves every slide as an exact 1920 x 1080 PNG, captured only after fonts and animations have settled.
- A fixed demo date, so dates in the demos never go stale.
- The five projects based on real systems, each designed as one full screen around its own main object, with its own brand, type, motion and a before-and-after of the mess it replaced:
  - Vialine Pharmacy: an expiry runway that places every batch on a year of calendar, with "Jump a month" to see what will expire next.
  - Harbor & Hearth Cafes: a rota wall showing planned shifts against real clock-ins, with corrections on sticky notes and Total, Break and Worked for every shift.
  - Kiln & Clay: one inbox for three sales channels, where a message fills an order slip and making the order takes the piece off shared stock.
  - Lantern Events: the guest's invitation and reply card, with a meal for each person and the card sent into its envelope.
  - Brightwell Supply: a live price sheet at the reseller's tier, marking every price that moved this month.
- A shared screen canvas: every demo is designed at 1440 x 900 and scaled to fit, so it looks the same on a phone, a laptop and a slide.
- Browser tests that load every project page and its slides, scan each page for accessibility problems and check nothing scrolls sideways on a phone.
- Repository setup: React, Vite, TypeScript and Tailwind CSS; Biome, Lefthook and commitlint; Vitest and Playwright with axe; continuous integration on a self-hosted runner; pull request and issue templates; the design and the build plan in `docs/`.
