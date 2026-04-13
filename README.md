# Playwright E-Commerce Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33)
![API](https://img.shields.io/badge/API-Contract%20Tests-1F6FEB)
![Browsers](https://img.shields.io/badge/Browsers-Chromium%20%7C%20Firefox%20%7C%20WebKit-8A63D2)
![CI](https://img.shields.io/badge/GitHub%20Actions-Ready-24292F)

Automation framework for the e-commerce stack in:

- `../Backend` - Express, MySQL, JWT auth, cart, and orders API
- `../FrontEnd` - Next.js shop UI

It is designed to look strong on GitHub: typed fixtures, page objects, API client abstractions, environment-driven config, CI workflow, reports, screenshots, traces, and readable test strategy docs.

## What It Tests

| Area | Coverage |
| --- | --- |
| API health | `/health` response wrapper |
| Products API | Catalog list and product detail contracts |
| Auth API | Unique user registration and token session |
| Cart API | Add item, retrieve cart, create order |
| Auth UI | Guest redirect and registration flow |
| Catalog UI | Product listing, sorting, and product details |
| Checkout UI | Add to cart through order success |

## Project Structure

```text
.
├── .github/workflows/playwright.yml
├── docs/TEST-STRATEGY.md
├── playwright.config.ts
├── tests
│   ├── api
│   ├── e2e
│   └── support
│       ├── api
│       ├── data
│       └── pages
├── .env.example
├── package.json
└── tsconfig.json
```

## Quick Start

Install dependencies:

```bash
npm install
npm run install:browsers
```

Create your local environment file:

```bash
cp .env.example .env
```

Run against already-running apps:

```bash
npm test
```

Run only one layer:

```bash
npm run test:api
npm run test:e2e
```

Open the HTML report:

```bash
npm run report
```

## Running The Sibling Apps

By default, tests expect these services to be running:

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:3001`

To let Playwright start them from this repo:

```bash
START_APP_SERVERS=true npm test
```

That uses:

- `BACKEND_DIR=../Backend`
- `FRONTEND_DIR=../FrontEnd`

The backend still needs its own database environment configured before it can serve product, cart, and order requests.

## CI Setup

The GitHub Actions workflow runs typecheck, installs Playwright browsers, runs tests, and uploads reports.

Add repository secrets for deployed test environments:

- `BASE_URL`
- `API_BASE_URL`
- `TEST_USER_PASSWORD`

Optional:

- `TEST_USER_EMAIL`

## Useful Commands

| Command | Use |
| --- | --- |
| `npm test` | Run all Playwright projects |
| `npm run test:api` | Run API tests only |
| `npm run test:e2e` | Run browser tests only |
| `npm run test:headed` | Watch tests in a real browser |
| `npm run test:debug` | Debug with Playwright Inspector |
| `npm run typecheck` | Validate TypeScript framework code |
| `npm run report` | Open the HTML report |

## Framework Notes

Specs stay small by using:

- `tests/support/api/ecommerce-api.ts` for backend calls
- `tests/support/pages/*` for browser interactions
- `tests/support/fixtures.ts` for shared Playwright fixtures
- `tests/support/data/test-users.ts` for unique test users

Tests skip gracefully when seeded catalog data is missing, which keeps empty dev environments understandable while still making real issues visible when data exists.
