# Playwright notes 
Playwright drives a real browser. It talks to the rendered page, not to React, Angular, or Vue internals. 

## Characteristics 
- Locators such as `getByRole`, `getByLabel`, `getByPlaceholder`, and `getByText` are Playwright APIs. They work for any frontend framework. 
- Tests can click and type like a user without global component ids. Prefer visiable roles andnames first. Add `data-testid` only when the page is ambiguous or unstable. 
- Playwright waits for elements to be ready before acting, which reduces manual sleeps. 
- The same toolkit can run API checks with `request` and browser e2e with `page`. 
- Failures can keep screenshots, traces, and videos. This repo currently sets `screenshot` to `only-on-failure`, `trace` to `on-first-retry`, and `video` to `on`. See `docs/running-tests.md` for the commands. 