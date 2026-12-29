# Business Systems Portfolio

[![CI](https://github.com/rehrabbi/business-systems-portfolio/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/rehrabbi/business-systems-portfolio/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rehrabbi/business-systems-portfolio)](https://github.com/rehrabbi/business-systems-portfolio/releases)
[![Live site](https://img.shields.io/badge/live-business--systems--portfolio.vercel.app-1f6feb)](https://business-systems-portfolio.vercel.app)

[![The home page: twelve business problems, each with the system that fixes it](public/brand/og-image.jpg)](https://business-systems-portfolio.vercel.app)

Twelve business problems and the systems that fix them. Each project shows the mess first (a spreadsheet, a group chat, a paper notebook, a shared inbox), then the system that replaces it, as a working demo with its own made-up brand.

The site is frontend only. Every person, business, price and record in it is made up, and nothing is saved to a server.

## The projects

| # | Problem | Fix | Kind |
|---|---|---|---|
| 1 | Stock never matches the spreadsheet; expired batches get sold | Inventory with batches, expiry and alerts | Based on a real system |
| 2 | Payroll fights over attendance kept by selfies and a logbook | Attendance with late, undertime and overtime worked out | Based on a real system |
| 3 | Orders lost across three social inboxes | One order board from New to Delivered | Based on a real system |
| 4 | Event headcount wrong, caterer gets the wrong number | RSVP with guest list, meals and door check-in | Based on a real system |
| 5 | Resellers quote last month's prices | Partner price portal by tier | Based on a real system |
| 6 | Double-booked appointments and no-shows | Booking calendar with a waitlist | Concept |
| 7 | Leave tracked in someone's head | Leave portal with balances and clash checks | Concept |
| 8 | Quotes retyped with wrong prices | Quote builder with tax and numbering | Concept |
| 9 | Deliveries run by group chat | Dispatch board and tracking timeline | Concept |
| 10 | Purchase requests stuck in email | Purchase requests with budget meters | Concept |
| 11 | Complaints in one shared inbox | Ticket queue with owners and deadlines | Concept |
| 12 | No record of who has company equipment | Asset register with check-out and QR labels | Concept |

## Running it

Requires Node 24 and pnpm 12.

| Command | What it does |
|---|---|
| `pnpm install` | Install dependencies and the git hooks |
| `pnpm dev` | Start the site locally |
| `pnpm build` | Type-check and build for production |
| `pnpm lint` | Check formatting and lint rules (Biome) |
| `pnpm typecheck` | Check types |
| `pnpm test` | Run the unit tests (Vitest) |
| `pnpm test:e2e` | Run the browser tests on a phone and a desktop, with accessibility checks (Playwright and axe) |
| `pnpm slides` | Save every slide view as a 1920 x 1080 PNG in `slides/` |

## How the work is organised

- `main` holds released versions only. `develop` is the default branch.
- Every change is made on a feature branch and merged into `develop` by pull request, after review and passing checks.
- Releases go from `develop` into `main` with a version tag, a changelog entry and a GitHub release.
- Commit messages follow Conventional Commits and are checked on every commit and pull request.
- Checks run on every pull request: lint, types, unit tests, the build, commit messages, browser tests on a phone and a desktop, and a scan for committed secrets.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the details and [CHANGELOG.md](CHANGELOG.md) for what each version changed.

## Stack

React, Vite, TypeScript, Tailwind CSS, React Router and Motion, tested with Vitest, Testing Library, Playwright and axe.

## Security and license

Found a problem? See [SECURITY.md](SECURITY.md).

The code is public to read and review, and all rights are reserved. See [LICENSE](LICENSE).
