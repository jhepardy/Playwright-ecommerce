# Test Strategy

This framework is built for the e-commerce projects in sibling directories:

- Backend: `../Backend`
- Frontend: `../FrontEnd`

## Layers

| Layer | Folder | Purpose |
| --- | --- | --- |
| API contract | `tests/api` | Validate response shape, auth, cart, and order behavior through HTTP. |
| Browser E2E | `tests/e2e` | Validate user journeys through the Next.js app in Chromium, Firefox, WebKit, and mobile Chrome. |
| Support code | `tests/support` | Keep selectors, API calls, and test data out of spec files. |

## Coverage

- Health endpoint responds with the documented wrapper.
- Product listing returns typed catalog records.
- Product detail works for seeded products.
- User registration creates a token-bearing session.
- Cart and order APIs work together for an in-stock product.
- Guests are redirected from protected pages.
- Registration lands on the product catalog.
- Product sorting and product detail navigation work in the browser.
- Cart and checkout complete a happy-path order.

## Data Model

Tests create unique users using the current run id, worker id, and a random suffix. This keeps parallel runs isolated and avoids reusing credentials across CI runs.

Tests that need catalog data skip themselves when no seeded products exist. Tests that place orders require at least one in-stock product.

## Selectors

Browser tests use `data-testid` attributes that already exist in the frontend. Page objects live under `tests/support/pages`, which keeps selectors centralized and easy to update when the UI changes.

## Environments

Local defaults:

- `BASE_URL=http://localhost:3001`
- `API_BASE_URL=http://localhost:3000`

Set `START_APP_SERVERS=true` when you want Playwright to launch `../Backend` and `../FrontEnd` during local test runs.

For GitHub Actions, add repository secrets:

- `BASE_URL`
- `API_BASE_URL`
- `TEST_USER_PASSWORD`
- Optional: `TEST_USER_EMAIL` if you want a known reusable account for future specs.
