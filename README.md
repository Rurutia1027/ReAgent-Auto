# ReAgent-Auto: Ragent frontend automation 

Playwright + TypeScript automation for the Ragent frontend. 

This repository is standalone. In day-to-day work, the test suite is usually kept out of the product codebases. This repo only owns browser automation: page objects, specs, Playwright config, fixtures, and CI for this suite. The frontend and backend live in separate repositories and are treated as external systems under test. 

| Role | Repository |
| --- | --- |
| Automation, Playwright, fixtures | [ReAgent-Auto](https://github.com/Rurutia1027/ReAgent-Auto) |
| Frontend under test | [ReAgent-Frontend](https://github.com/Rurutia1027/ReAgent-Frontend) |
| Backend API | [ReAgent-Backend](https://github.com/Rurutia1027/ReAgent-Backend) |

The suite uses a real browser to drive the UI from component clicks up to full pages. The goal is integration and end-to-end coverage of critical flows: user actions, route guards, and the resulting page state. 

Playwright stays in this automation repository so scenario fixtures and test datasets can be built here without coupling them to the frontend and backend apps. 


## Coverage 
Critical-flow coverage is still being filled in. The only flow implemented today is login. 

| Flow | Status | Spec |
| --- | --- | --- |
| Login | Covered | `tests/login.spec.ts` |
| Other core scenarios | To be added | — |

Login cases currently covered: 
- Unauthenticated `/chat` redirects to `/login` 
- Empty username and password show a form error 
- Wrong password stays on `/login`
- Valid credentials land on `/chat` 
- Authenticated visit  to `/login` redirects to `/chat` 

## Fixtures 
Scenarios fixtures and test datasets are planned, not implemented yet. They will live in this repository so each critical flow can load its own data setup, for example users, knowledge bases, and chat session. 

Until that lands, tests use the target environment accoutn from `E2E_USERNAME` and `E2E_PASSWORD`. 


## Environment ownership 
Building the test environment is a Quality Engineer responsibility. The automation repository does not clone, build, or deploy the product apps. 

Typical local or **CI** flow: 
1. Clone [ReAgent-Backend](https://github.com/Rurutia1027/ReAgent-Backend) and deploy the backend
2. Clone [ReAgent-Frontend](https://github.com/Rurutia1027/ReAgent-Frontend) and deploy the frontend against that backend
3. Clone [ReAgent-Auto](https://github.com/Rurutia1027/ReAgent-Auto)
4. Point `BASE_URL` at the deployed frontend
5. Run the Playwright e2e suite



## Prerequisites 

- Node.js 22+
- A running frontend from ReAgent-Frontend, reachable at `BASE_URL` (default `http://127.0.0.1:5173`)
- A running backend from ReAgent-Backend that the frontend can call, for cases such as `/auth/login`
- A valid account in that environment (`E2E_USERNAME` / `E2E_PASSWORD`)

This repo does not start, build, or vendor the frontend or backend. The Quality Engineer prepares those environments first. 


## Setup 

```bash 
cp .env.example .env 
npm install 
npx playwright install chromium 
```

Override `BASE_URL` , `E2E_USERNAME`, or `E2E_PASSWORD` in `.env` or the shell when needed. 

## Run 
```bash 
npm test
npm run test:headed 
npm run test:ui 
npm run report 
```

## CI pipeline 
CI for this repository runs only the automation suite. It does not checkout or build ReAgent-Frontend or ReAgent-Backend. 

Pipeline steps: 
- Check out this automation repository 
- Install Node.js 22+
- `npm ci` 
- `npx playwright install --with-deps chromium`
- `npx playwright test`
- Upload `playwright-report` and `test-results/` as artifacts 


Required CI environment: 
- `BASE_URL` - deployed or preview frontend URL 
- `E2E_USERNAME` / `E2E_PASSWORD` - credenitals for that environment
- `CI=true` - enables Playwright retries nad `forbidOnly`

The target frontend and backend must already be running before step 5. This pipeline fails if `BASE_URL` is unreachable. 

Example GitHub Actions job: 

```yaml 
jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test
        env:
          CI: true
          BASE_URL: ${{ vars.BASE_URL }}
          E2E_USERNAME: ${{ secrets.E2E_USERNAME }}
          E2E_PASSWORD: ${{ secrets.E2E_PASSWORD }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: |
            playwright-report/
            test-results/
```

## Layout 
- `pages/login.page.ts` - login page object 
- `tests/login.spec.ts` - login critical-flow specs 
- `playwright.config.ts` - Chromium project, HTLML reporter, `BASE_URL` from env 
- `fixtures/` - planned home for scenario datasets 