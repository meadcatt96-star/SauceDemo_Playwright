# SauceDemo – Manual & Automated Testing

Application under test: [SauceDemo (Swag Labs)](https://www.saucedemo.com)

The project follows a complete testing cycle: test design → manual test runs → bug reports in Jira →
root-cause analysis → regression testing → automation with Playwright → continuous integration with GitHub Actions.

---

## Highlights

- 39 manual test cases, executed in 3 test runs (functional + 2 regression runs)
- 12 bugs reported in Jira, including a blocker found in regression
- Root-cause analysis of a rounding bug in Chrome DevTools, fix simulated with Local Overrides
- 62 automated Playwright tests, run in 3 browser engines (Chromium, Firefox, WebKit) = 186 test runs
- Known bugs and blocked tests tracked in automation and linked to Jira (`test.fail()` / `test.skip()`)
- Data-driven tests, regression suite with tags, and a codegen before/after refactoring
- CI/CD: tests run automatically on every push and pull request

---

## Tools

|                Area                     |                    Tools                        |
|---|---|
| Test design & management                |                 Google Sheets                   |
| Bug tracking                            |                     Jira                        |
| Investigation                           | Chrome DevTools (Elements, Console, Network, Sources, Application, Local Overrides), Ranorex Selocity |
| Automation                              | Playwright Test, JavaScript, Node.js, VS Code |
| CI/CD                                   | GitHub Actions |
| Environment                             | macOS 15.7.3 (MacBook), Chrome 156; CI: Ubuntu (GitHub-hosted runner) |

---

## Repository structure

```
.github/workflows/playwright.yml   CI pipeline
docs/manual-testing/               test cases and run results (PDF, XLSX)
docs/bug-reports/                  all bug reports (BUG_REPORTS.md)
docs/case-study/                   rounding bug investigation
docs/screenshots/                  Jira, CI and report screenshots
tests/                             Playwright tests
playwright.config.js               browsers, reporters, CI settings
```

---

## 1. Manual testing

Test cases and results: [Google Sheet](https://docs.google.com/spreadsheets/d/1GLKsUButmkwKSo1LBhOSOR1-CrPkuicX-_PEYzqao9U/edit?usp=sharing) [PDF export](tests/docs/manual-testing/SauceDemoTesting.pdf)

Scope: login, product list, sorting, product details, cart, checkout, order completion, menu, session and footer links.
Test design techniques: equivalence partitioning, edge cases, negative testing, risk-based regression.
Test types: positive, negative, edge case, UI, calculation, accessibility (keyboard), security (access without login).

| Run | Date | Build | Result |
|---|---|---|---|
| Run 1 – Functional | 2026-11-21 | Build 1 (`standard_user`) | 39 executed: 34 Pass, 5 Fail |
| Run 2 – Regression | 2026-11-23 | Build 2: fix for SAUCE-4 (simulated) | Fix confirmed, 0 regressions; 4 bugs still open → release OK |
| Run 3 – Regression | 2026-11-23 | Build 3: faulty build (simulated with `problem_user`) | Smoke test failed; 8 regressions caused by 7 bugs, 8 tests blocked → build rejected |

Each run records the build, environment, a smoke test, results and the release decision.
Blocked tests reference the bug that blocks them.

---

## 2. Bug reports (Jira)

All reports: [Jira.csv](tests/docs/bug-reports/Jira.csv) [PDF bug reports](tests/docs/bug-reports)

> Bugs were tracked in Jira (project key SAUCE). Jira's free plan doesn't allow public access, so the issues are exported here as CSV and PDF.

Each report contains: title, ID, severity, priority, summary, environment, preconditions, steps to reproduce,
expected and actual result, frequency, logs/attachments (screenshots, video, Console output) and related test cases.

| Key | Title | Severity / Priority | Found in | Status |
|---|---|---|---|---|
| SAUCE-1 | Checkout accepts a First Name made only of spaces | Major / Medium | Run 1 | Open |
| SAUCE-2 | Zip/Postal code validates input with letters in the Checkout form | Major / Medium | Run 1 | Open |
| SAUCE-3 | Checkout is allowed with an empty cart | Major / Medium  | Run 1 | Open |
| SAUCE-4 | In the Checkout: Overview, Item Total number is not rounded ($121.94999999999999) | [ ] / Low | Run 1 | Fixed (Run 2) |
| SAUCE-5 | Reset App State option in the Menu does not reset the app | Minor / Low | Run 1 | Open |
| SAUCE-6 | All products show the same image | Major / Medium | Run 3 | Open |
| SAUCE-7 | Product descriptions don’t match product names | Minor / High | Run 3 | Open |
| SAUCE-8 | Product sorting option is nonresponsive | Major / Medium | Run 3 | Open |
| SAUCE-9 | Clicking a product opens the details of a different product | Major / High | Run 3 | Open |
| SAUCE-10 | “Remove” button on the product list does nothing | Major / High | Run 3 | Open |
| SAUCE-11 | "Add to cart” doesn’t work for 3 products | Critical / High | Run 3 | Open |
| SAUCE-12 | Last Name field doesn’t accept input, checkout can’t be completed | Blocker / Highest | Run 3 | Open |

### Test documentation

- **Test cases and test runs (Google Sheets):** [SauceDemo manual test runs](https://docs.google.com/spreadsheets/d/1GLKsUButmkwKSo1LBhOSOR1-CrPkuicX-_PEYzqao9U/edit?usp=sharing)
- **Bug reports (Jira export):** [Jira.csv](tests/docs/bug-reports/Jira.csv) and [PDF bug reports](tests/docs/bug-reports): 12 bugs, SAUCE-1 to SAUCE-12
- **Screenshots:** [tests/docs/screenshots](tests/docs/screenshots)
- **Manual testing documents:** [tests/docs/manual-testing](tests/docs/manual-testing)

> Bugs were tracked in Jira (project key SAUCE). Jira's free plan doesn't allow public access,
> so the issues are exported as CSV and PDF.

---

## 3. Case study: Item total rounding (SAUCE-4)

When 5 specific items are added in a specific order, Item total on Checkout: Overview shows
`$121.94999999999999` instead of `$121.95`, while Tax and Total are displayed correctly.

Investigation:
1. Reproduced the bug and found that it depends on the order of the items (floating-point addition).
2. Searched the minified JavaScript in DevTools → Sources (⌥⌘F), pretty-printed it and set a breakpoint.
3. Found that the item total is returned without rounding, while Tax and Total use `toFixed(2)`.
4. Simulated the fix with Chrome Local Overrides (`toFixed(2)` added) and verified it in regression Run 2.

Full write-up: (<tests/docs/case-study/SauceDemoTesting - Case Study - F-35.pdf>)

---

## 4. Test automation (Playwright)

### Test files

| File | Covers | Tests |
|---|---|---|
| `login.spec.js` | F-01 – F-11: valid/invalid login, errors, Enter key, protected pages | 11 |
| `products.spec.js` | F-12 – F-23: product data, sorting, cart | 16 |
| `datadriventesting.spec.js` | F-17: product detail page, one test per product (data-driven) | 6 |
| `checkout.spec.js` | F-24 – F-35: checkout form, validation, overview, cancel | 11 |
| `checkoutcomplete.spec.js` | F-31: completing the order | 1 |
| `userinterface.spec.js` | F-36 – F-39: menu, Reset App State, logout, footer links | 4 |
| `regression-problem-user.spec.js` | Run 3 regressions and blocked tests (`@regression`) | 11 |
| `codegen-raw.spec.js` / `codegen-clean.spec.js` | F-32 recorded with codegen, then refactored | 2 |
| Total | | 62 per browser |

Every test is named after its manual test case (e.g. `F-19 Cart: Add all 6 products`),
and tests for known bugs include the Jira key, so each test can be traced to the test case sheet and to Jira.

### Approach

- Locators: I inspect each element in DevTools and verify the locator (⌘F, `$$()`, `$x()`) before using it.
  Preferred order: `id` / `data-test` → role + name → text → XPath. I avoid position-based locators.
- Independent tests: every test creates its own starting state (login in `beforeEach`, items added in the test), so tests can run in any order.
- Clear checks: list checks with `toHaveText([...])`, counts with `toHaveCount()`, attributes with `toHaveAttribute()`, and URL for pages and external links.
- Known bugs: tests check the correct behaviour and are marked `test.fail()` with the Jira key.
  If a bug is fixed, Playwright reports the test as "unexpectedly passed", a signal to retest and close the issue.
- Blocked tests: marked `test.skip()` with the blocking bug as the reason, mirroring the manual "Blocked" status.
- Data-driven testing: product data is kept in a list and one test is generated per product.
- Regression: `problem_user` simulates a faulty build. A representative set of regressions (data, sorting,
  add to cart, the blocker) is automated and tagged `@regression`. In a real project the same suite would be re-run against each new build.
- Codegen: I recorded flow F-32 with Playwright codegen and refactored it: removed redundant steps,
  replaced weak checks (e.g. an element present on every page) with URL and title checks, and made assertions exact.


### Results (per browser)

| Result | Tests |
|---|---|
| Passed | 46 |
| Expected to fail (known bugs, `test.fail()`) | 14 |
| Skipped (blocked by SAUCE-12, `test.skip()`) | 2 |
| Total | 62 |

Run in Chromium, Firefox and WebKit: 186 test runs, covering the three major browser engines.

![HTML report](tests/docs/screenshots/playwright-report-html.png)

---

## 5. CI/CD (GitHub Actions)

The workflow [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) runs automatically
on every push and pull request to `main`, and can also be started manually.

Pipeline: checkout → install Node.js → `npm ci` → install browsers → run all tests → upload the HTML report.

- In CI the config retries failed tests twice, runs tests one at a time and blocks a forgotten `test.only`.
- Repository: [\[github.com/meadcatt96-star/SauceDemo_Playwright](https://github.com/meadcatt96-star/SauceDemo_Playwright)
- Pipeline runs (CI): [GitHub Actions](hhttps://github.com/meadcatt96-star/SauceDemo_Playwright/actions)

![GitHub Actions runs](tests/docs/screenshots/gitruns.png)

What CI taught me: the first pipeline run failed. A wrong locator on the login page affected 30 tests,
and a hidden timing problem showed up only in WebKit: a check passed in Chromium by luck because it ran
before the new page was drawn. Both were fixed in the tests. One timeout in Firefox turned out to be a one-off network delay (flaky), which CI retries handle.

---

## 6. How to run locally

Requirements: Node.js (LTS) and Git.

```bash
git clone https://github.com/meadcatt96-star/SauceDemo_Playwright.git
cd SauceDemo_Playwright
npm ci
npx playwright install
```

```bash
npx playwright test                                   # all tests, all browsers
npx playwright test --project=chromium                # one browser
npx playwright test tests/login.spec.js --headed      # one file, browser visible
npx playwright test --grep @regression                # regression tests only
npx playwright test --ui                              # visual test runner
npx playwright show-report                            # open the HTML report
```

---

## What I learned

- Building my own locators from the DOM instead of guessing them, and verifying them before use
- The difference between actions (`click`, `fill`, `selectOption`) and checks (`expect(...)`)
- Writing tests that are independent, readable and traceable to test cases and bugs
- Why tests become flaky (timing, parallel runs, external websites) and how to make them stable
- How cross-browser runs and CI expose problems that don't appear locally

---