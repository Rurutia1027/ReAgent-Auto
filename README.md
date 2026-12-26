# Ragent frontend automation

Playwright + TypeScript automation for the Ragent frontend.

This repository is standalone. In day-to-day work, the test suite is usually kept out of the product codebases. This repo only owns automation: API specs, e2e specs, page objects, Playwright config, fixtures, and CI. The frontend and backend live in separate repositories and are treated as external systems under test.

| Role | Repository |
| --- | --- |
| Automation, Playwright, fixtures | [ReAgent-Auto](https://github.com/Rurutia1027/ReAgent-Auto) |
| Frontend under test | [ReAgent-Frontend](https://github.com/Rurutia1027/ReAgent-Frontend) |
| Backend API | [ReAgent-Backend](https://github.com/Rurutia1027/ReAgent-Backend) |

The suite covers two layers:

- **API**: Playwright `request` checks backend contracts without opening a browser
- **E2E**: a real browser drives the UI from component clicks up to full pages

Playwright stays in this automation repository so scenario fixtures and test datasets can be built here without coupling them to the frontend or backend apps.

## Coverage

Critical-flow coverage is still being filled in. The only flow implemented today is login, at both API and e2e layers.

| Flow | Layer | Status | Spec |
| --- | --- | --- | --- |
| Login / auth | API | Covered | `tests/api/auth.spec.ts` |
| Login | E2E | Covered | `tests/e2e/login.spec.ts` |
| Other core scenarios | API + E2E | To be added | — |

API cases currently covered:

- Valid login returns a token
- Wrong password is rejected
- Empty username and password are rejected
- `/user/me` returns the current user with a valid token
- `/user/me` is rejected without a token
- Logout invalidates the token

E2E cases currently covered:

- Unauthenticated `/chat` redirects to `/login`
- Empty username and password show a form error
- Wrong password stays on `/login`
- Valid credentials land on `/chat`
- Authenticated visit to `/login` redirects to `/chat`

## Visual regression

Playwright e2e can do visual regression with `expect(page).toHaveScreenshot()`. This suite does not enable it yet.

Visual snapshots are useful later for stable layout pages. They are a poor first gate for login and chat flows because fonts, animation, live data, and engine type can change pixels without a real product bug. Functional API + e2e coverage comes first.

Current screenshot and recording settings stay explicit:

- `screenshot: "only-on-failure"`
- `trace: "on-first-retry"`
- `video: "on"`

## Fixtures

Scenario fixtures and test datasets are planned, not implemented yet. They will live in this repository so each critical flow can load its own data setup, for example users, knowledge bases, and chat sessions.

Until that lands, tests use the target environment account from `E2E_USERNAME` and `E2E_PASSWORD`.

## Environment ownership

Building the test environment is a Quality Engineer responsibility. The automation repository does not clone, build, or deploy the product apps.

Typical local or CI flow:

1. Clone [ReAgent-Backend](https://github.com/Rurutia1027/ReAgent-Backend) and deploy the backend
2. Clone [ReAgent-Frontend](https://github.com/Rurutia1027/ReAgent-Frontend) and deploy the frontend against that backend
3. Clone [ReAgent-Auto](https://github.com/Rurutia1027/ReAgent-Auto)
4. Point `BASE_URL` at the deployed frontend and `API_BASE_URL` at the deployed backend
5. Run the Playwright API and e2e suites

## Prerequisites

- Node.js 22+
- A running frontend from ReAgent-Frontend, reachable at `BASE_URL` (default `http://127.0.0.1:5173`)
- A running backend from ReAgent-Backend, reachable at `API_BASE_URL` (default `http://127.0.0.1:9090/api/ragent`)
- A valid account in that environment (`E2E_USERNAME` / `E2E_PASSWORD`)

This repo does not start, build, or vendor the frontend or backend. The Quality Engineer prepares those environments first.

## Setup

```bash
cp .env.example .env
npm install
npx playwright install chromium
```

Override `BASE_URL`, `API_BASE_URL`, `E2E_USERNAME`, or `E2E_PASSWORD` in `.env` or the shell when needed.

## Run

The frontend and backend must already be running. Full command notes live in [`docs/running-tests.md`](docs/running-tests.md).

```bash
npm test
npx playwright test tests/api
npx playwright test tests/e2e
npm run test:headed -- tests/e2e
npm run test:ui -- tests/e2e
npx playwright test tests/e2e --trace on
npm run report
```

Video recording is enabled in `playwright.config.ts` with `video: "on"`. This Playwright CLI has no `--video` flag. After a run, open `npm run report` and click a test to play its recording.

## CI pipeline

The workflow lives in [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml). It is written for [ReAgent-Auto](https://github.com/Rurutia1027/ReAgent-Auto) as a standalone repository.

CI for this repository runs only the automation suite. It does not check out, build, or deploy [ReAgent-Frontend](https://github.com/Rurutia1027/ReAgent-Frontend) or [ReAgent-Backend](https://github.com/Rurutia1027/ReAgent-Backend). Those environments are prepared separately, then this pipeline tests them through `BASE_URL` and `API_BASE_URL`.

Triggers:

- Push to `main`
- Pull request to `main`
- Manual `workflow_dispatch`, with optional `base_url` and `api_base_url` inputs

Pipeline steps:

1. Check out ReAgent-Auto
2. Install Node.js 22
3. Require `BASE_URL`, `API_BASE_URL`, `E2E_USERNAME`, and `E2E_PASSWORD`
4. Check that the deployed frontend and backend login API are reachable
5. `npm ci`
6. `npm run typecheck`
7. `npx playwright install --with-deps chromium`
8. `npm run test:api`
9. `npm run test:e2e`
10. Upload `playwright-report/` and `test-results/` as artifacts

Required GitHub settings on ReAgent-Auto:

| Name | Type | Purpose |
| --- | --- | --- |
| `BASE_URL` | Variable | Deployed ReAgent-Frontend URL |
| `API_BASE_URL` | Variable | Deployed ReAgent-Backend API URL, for example `https://api.example.com/api/ragent` |
| `E2E_USERNAME` | Secret | Account in that environment |
| `E2E_PASSWORD` | Secret | Password for that account |

The target frontend and backend must already be running before the test steps. This pipeline fails if those URLs are missing or unreachable.

## Layout

- `helpers/env.ts` — credentials and API base URL
- `helpers/api.ts` — shared API result helpers
- `pages/login.page.ts` — login page object
- `tests/api/auth.spec.ts` — auth API specs
- `tests/e2e/login.spec.ts` — login e2e specs
- `playwright.config.ts` — Chromium project, HTML reporter, explicit `trace` / `screenshot` / `video` (`video` is currently `on`)
- `docs/running-tests.md` — local commands for API, e2e, headed runs, traces, video, and the HTML report
- `.github/workflows/playwright.yml` — standalone CI for ReAgent-Auto
- `fixtures/` — planned home for scenario datasets