# Running tests

This repository runs Playwright against an already running frontend and backend. It does not start those apps.

## Prerequisites

- Node.js 22+
- Frontend reachable at `BASE_URL` (default `http://127.0.0.1:5173`)
- Backend reachable at `API_BASE_URL` (default `http://127.0.0.1:9090/api/ragent`)
- A valid account in `E2E_USERNAME` / `E2E_PASSWORD`

First-time setup:

```bash
cp .env.example .env
npm install
npx playwright install chromium
```

## Run the suite

Run every API and e2e spec:

```bash
npm test
```

Run only frontend e2e specs:

```bash
npx playwright test tests/e2e
```

Run only API specs:

```bash
npx playwright test tests/api
```

Run one file:

```bash
npx playwright test tests/e2e/login.spec.ts
```

Watch the browser while tests run:

```bash
npm run test:headed -- tests/e2e
```

Open Playwright UI mode:

```bash
npm run test:ui -- tests/e2e
```

## Watch clicks, video, and traces

Playwright Test in this repo has no `--video` CLI flag. Video recording is controlled in `playwright.config.ts`:

```ts
video: "on"
```

Each test run then keeps a `.webm` recording under `test-results/`. Open the HTML report and click a test to play it:

```bash
npx playwright test tests/e2e
npx playwright show-report
```

`--trace` is a CLI flag. Use it when you want a step-by-step replay of clicks, fills, and page changes:

```bash
npx playwright test tests/e2e --trace on
npx playwright show-report
```

Open the last HTML report:

```bash
npm run report
```

The report is served at `http://localhost:9323`. Stop it with `Ctrl+C`.

## Failure screenshots and context

The current capture settings are:

- `screenshot: "only-on-failure"` — a failed test keeps a screenshot of the page at failure
- `trace: "on-first-retry"` — a retry keeps a Playwright trace
- `video: "on"` — every test keeps a recording

Passed tests still produce video. Failed tests also show the screenshot, error, and current page context in the HTML report.

## Commands that do not work here

```bash
npx playwright test tests/e2e --video on
```

This fails with `unknown option '--video'`. Enable recording in `playwright.config.ts`, then run `npx playwright test`.
