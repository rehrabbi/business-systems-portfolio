# Changelog

All notable changes to this project are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.3.3] - 2027-01-02

### Added

- A security policy, a scan for committed secrets on every push, and monthly dependency updates.

### Changed

- The repository is public. Checks now run on GitHub's own machines.

## [1.3.2] - 2026-12-29

### Fixed

- The Email button on every page now opens a message to the right inbox.

## [1.3.1] - 2026-12-14

### Fixed

- Links to the site now show a preview card with a picture of the home page on LinkedIn, Messenger and email, instead of a blank box.

## [1.3.0] - 2026-12-02

### Changed

- How we work: the second step is now Review. No price is given on the first call; we work out what the project needs, and the fixed price follows in a written proposal. Websites, stores and small systems are still priced from the standard packages.
- The Pricing page is now a Services page with no prices. For each service it lists what you get, the rounds of changes, the free support and the usual timeline, plus what every project includes, how payment works and what is not included. Prices are sent in the written proposal. Old links to /pricing open the Services page.
- Websites are designed and built by us only (Squarespace and WordPress are no longer offered); online stores are a Shopify store set up by us or a custom store built by us (WooCommerce is no longer offered).

## [1.2.0] - 2026-12-02

### Added

- A Pricing page with "starting from" prices in pesos and US dollars for websites, online stores, business systems, automations and care plans.
- A How we work page with the ten steps every project follows, from the first call to care after launch.
- Links to both pages in the home page's top bar.

## [1.1.0] - 2026-12-01

### Changed

- A new design for the site around the projects, called One line. A single vertical line runs down every page: left of it the page is dark and shows each business's mess, right of it the page is light and shows the system that replaced it. On the home page the line cuts the headline and a full-width band for each project, so one drag compares all twelve. On a project page it cuts a large before-and-after, with the story on the dark side and the fix on the light side, followed by the live demo.
- Instrument Sans is the frame's typeface, condensed for project titles.
- Each project page links to the previous and next project.

## [1.0.2] - 2026-12-01

### Added

- Each page names itself in the browser tab; the site has a favicon (the before-and-after divider) and link preview tags.
- A project that fails to download, for example in a tab left open across a new release, says so and offers to reload the page.

### Changed

- The home page loads each project's preview only when its tile comes near the screen, so the first visit downloads far less.
- The spec and plan refer to the owner by role.

### Fixed

- Loop Internet: the queue counts add up to the 20 the filters show, and Rosa's ticket due at 10:51 is in the deadline list.
- Kiln & Clay: the sold-out reply names the piece that ran out, and the reply and slip give the same next firing.
- Fernleaf Dental: the freed-slot log reads correctly for any patient and names the deposit.
- Slides are still pictures: nothing inside them can be reached with Tab, and arrow keys typed into a field no longer change slide.
- A slide is marked ready for export only after fonts that started loading late have loaded.
- Each project page has one main heading.
- The slide exporter stops its preview server on Windows and reports a clear error when the All slides page gives no project count.

## [1.0.1] - 2026-12-01

### Added

- Open full size: on a phone or tablet the demo opens in a full screen view at three quarters of its design size, keeping what the visitor did in it, so its text can be read and its buttons tapped.

### Fixed

- A swipe that starts on the before-and-after box now scrolls the page on a touch screen; a sideways drag or a tap still moves the divider.
- Opening a project from lower down the gallery now starts the page at the top.
- The unit test run no longer ends with errors from project previews still loading after the home page tests finish.

## [1.0.0] - 2026-12-01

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
- The seven concept projects, built the same way:
  - Fernleaf Dental: a day book with one column per chair, a deposit on every booking and a waitlist that fills a cancelled slot.
  - Quarry Studio: the approver's desk, each leave request shown against team coverage and project deadlines, approved or declined with a reason.
  - Ironclad Roofing: a quote book that numbers every quote, shows whether it was opened and lists this week's follow-ups.
  - Swiftbox Couriers: the rider's run on three phones, from the next stop to proof at the door to the rest of the run.
  - Halden School: the budget year, each department's spending, orders and waiting requests against its budget with a forecast.
  - Loop Internet: a shared queue sorted by reply deadline, where taking a ticket locks it to you.
  - Atlas Field Labs: the equipment cage drawn as its shelves, where every empty slot shows who has the item and when it is due.
- A shared screen canvas: every demo is designed at 1440 x 900 and scaled to fit, so it looks the same on a phone, a laptop and a slide.
- Browser tests that load every project page and its slides, scan each page for accessibility problems and check nothing scrolls sideways on a phone.
- Repository setup: React, Vite, TypeScript and Tailwind CSS; Biome, Lefthook and commitlint; Vitest and Playwright with axe; continuous integration; pull request and issue templates.

[Unreleased]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.3.3...HEAD
[1.3.3]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.3.2...v1.3.3
[1.3.2]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.3.1...v1.3.2
[1.3.1]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/rehrabbi/business-systems-portfolio/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/rehrabbi/business-systems-portfolio/releases/tag/v1.0.0
