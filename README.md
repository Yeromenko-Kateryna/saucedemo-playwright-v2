# SauceDemo Playwright QA Automation Portfolio

[SauceDemo](https://www.saucedemo.com/) is a demo e-commerce application used in this project as the application under test.

This repository contains end-to-end UI automation for SauceDemo using Playwright and TypeScript.

The project demonstrates practical QA Automation skills: test design, stable locator strategy, cross-browser execution, reusable test helpers, exploratory testing, evidence-backed bug reporting, and continuous integration with GitHub Actions.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions
- Prettier
- Playwright HTML Reports
- Chromium, Firefox, and WebKit
- Manual exploratory testing
- Risk-based test design

---

## Test Automation Architecture

The project uses a feature-based test structure.

```text
tests/
├── login-page.spec.ts
├── inventory-page.spec.ts
├── cart-page.spec.ts
├── checkout-step-one.spec.ts
├── checkout-overview.spec.ts
├── order-complete.spec.ts
├── sidebar-menu.spec.ts
├── persona-risks.spec.ts
└── saucedemo-test-helpers.ts
```

The suite starts with direct Playwright locators and introduces reusable helpers only for repeated workflows such as login and checkout setup.

This keeps the code readable and maintainable while avoiding unnecessary Page Object Model abstraction for a portfolio-sized project.

---

## Features

- Covers the complete SauceDemo customer journey from login to order completion
- Uses `data-test` selectors and accessible user-facing locators to reduce selector churn
- Runs tests in Chromium, Firefox, and WebKit
- Includes functional regression tests and known-issue diagnostics
- Uses reusable helpers for login and checkout setup
- Provides local TypeScript type checking and Prettier formatting checks
- Generates Playwright HTML reports
- Runs automated checks through GitHub Actions
- Documents test design, locator decisions, execution results, and bugs

---

## Test Coverage

The functional regression suite covers the main SauceDemo e-commerce flow.

### Login Page

- Login Page element validation
- Login with valid credentials
- Invalid credentials validation
- Locked-out user validation

### Inventory Page

- Inventory Page visibility after successful login
- Product card information validation
- Adding one product to the cart
- Removing one product from the Inventory Page
- Adding multiple products to the cart
- Opening Product Details from the product name
- Opening Product Details from the product image
- Returning to Inventory from Product Details
- Sorting products by name from A to Z
- Sorting products by name from Z to A
- Sorting products by price from low to high
- Sorting products by price from high to low
- Opening Cart Page from Inventory Page
- Dynamic validation for all available products

### Cart Page

- Cart Page visibility with one added product
- Removing a product from Cart Page
- Continue Shopping flow with cart state preservation
- Opening Checkout Step One from Cart Page
- Multiple products displayed on Cart Page
- Empty Cart Page validation

### Checkout Step One

- Checkout form visibility
- Required first name validation
- Required last name validation
- Required postal code validation
- Continuing with valid checkout information
- Returning to Cart Page after checkout cancellation

Additional manual exploratory coverage includes whitespace-only, Unicode, malformed, and long checkout input values.

### Checkout Overview

- Checkout Overview Page visibility
- Selected product validation
- Item total, tax, and total price validation
- Returning to Inventory after checkout cancellation

### Order Complete Page

- Order completion confirmation
- Cart reset and return to Inventory after clicking `Back Home`

### Sidebar Menu and Logout

- Opening Sidebar Menu and validating navigation items
- Closing Sidebar Menu
- Navigation through `All Items`
- Sauce Labs link validation through `About`
- Logout through Sidebar Menu

### Exploratory Findings

- Reset App State exploratory findings
- Persona-specific behavior exploration for `problem_user`, `error_user`, and `visual_user`

### Coverage Summary

| Area                            | Automated Scenarios |
| ------------------------------- | ------------------: |
| Login Page                      |                   4 |
| Inventory Page                  |                  14 |
| Cart Page                       |                   6 |
| Checkout Step One               |                   6 |
| Checkout Overview               |                   4 |
| Order Complete Page             |                   2 |
| Sidebar Menu and Logout         |                   5 |
| **Functional Regression Total** |              **41** |

The project also includes seven known-issue diagnostic scenarios:

- one empty-cart checkout diagnostic;
- six persona diagnostics covering `problem_user`, `error_user`, and `visual_user`.

```text
41 functional regression scenarios
7 known-issue diagnostic scenarios
48 automated scenario definitions
144 configured browser instances across Chromium, Firefox, and WebKit
```

---

## Locator Strategy

The locator strategy aims to keep selectors readable and resilient to UI changes.

- Prefer SauceDemo `data-test` attributes.
- Use user-facing locators for accessible controls where appropriate.
- Scope repeated product locators to a specific product card.
- Avoid brittle CSS selectors, position-based selectors, and Codegen noise.
- Keep assertions focused on visible user behavior.

Examples:

```ts
page.getByTestId('login-button');
page.getByRole('button', { name: 'Open Menu' });
productCard.getByRole('button', { name: 'Add to cart' });
```

Detailed locator rationale is available in [Locator Notes](docs/locator-notes.md).

---

## Known-Issue Diagnostics

In addition to functional regression coverage, the project includes seven focused diagnostics for documented SauceDemo known issues:

- one empty-cart checkout diagnostic;
- six persona-specific diagnostics for `problem_user`, `error_user`, and `visual_user`.

Six diagnostics have source-level annotations for the current phase and the outcome. Count
`REPRODUCED` or `NOT_REPRODUCED` only when the native attempt passes and the corresponding
outcome is present. A native failure, timeout, interruption, or teardown failure never counts
toward either outcome, even if an earlier annotation records one. An incomplete prerequisite
or observation has cause `UNKNOWN` unless evidence establishes a cause. `UNEXPECTED_BEHAVIOR`
records a positively observed unrelated state. `SETUP_OR_INFRA_ERROR` requires evidence
of that cause. Both are failing outcomes.

- `BUG-INV-004` compares a paired name/ID snapshot with the documented scenario roster. The
  exact alert, selected value, and observed order are evidence from the attempt. The end of
  the sort transition is unverified, so neither branch yields a conclusive outcome. Any future
  run of this diagnostic must authorize handling the documented alert and cancelling unexpected
  dialogs while stopping the scenario.
- `BUG-CART-001` can classify reproduction only after a confirmed empty-cart UI completion
  with no items and zero amounts in Overview. Empty-cart rejection at Checkout, Continue, or
  Finish has no established terminal contract. A hidden or disabled control, unexpected message,
  or stalled transition leaves the observation incomplete.
- `BUG-CHK2-001` requires all three valid fields to persist before Continue. `BUG-CHK1-003`
  can block this prerequisite. Confirmed Checkout Complete after one Finish supports
  `NOT_REPRODUCED`. A retained Overview needs an evidence-backed observation window.
- `BUG-INV-007` retains its legacy expected-failure comparison. Its native result is excluded
  from the explicit outcome counts. The wrong image, correct image mapping, product identities,
  complete roster, and reorder still need a defect-specific oracle.

Historical diagnostic pass totals below use expected-failure semantics.

Known findings and evidence are documented in [Bug Reports](docs/bug-reports.md).

---

## Historical Test Run

Before the final v1.0.0 remediation and suite consolidation, the project produced the following successful cross-browser result:

```text
Running 147 tests using 3 workers
147 passed (1.3m)
```

This historical result represents the previous configuration:

- 49 automated scenario definitions
- Chromium, Firefox, and WebKit
- 147 browser executions

The current configuration contains:

- 41 functional regression scenarios
- 7 known-issue diagnostics
- 48 automated scenario definitions
- 144 configured browser instances

The 144 configured instances split into 123 regression and 21 diagnostic instances. Execution
records are revision-specific.

| Date | Revision or scope | Reported results |
| --- | --- | --- |
| 2026-08-27 | Exact baseline `cfe266afbe5240397d9dbbccd7d029bbe9c6f438`, [CI run 33085929139](https://github.com/Yeromenko-Kateryna/saucedemo-playwright-v2/actions/runs/33085929139) | 123 regression passed. Diagnostics totaled 20 passed and 1 flaky under expected-failure semantics. `BUG-INV-006` was flaky in WebKit. Its cause is unknown. |
| 2026-08-27 | Same baseline, [CI run 33087491048](https://github.com/Yeromenko-Kateryna/saucedemo-playwright-v2/actions/runs/33087491048) | 123 regression passed. All 21 diagnostic instances passed under expected-failure semantics. |
| 2026-09-14 | Chromium, SHA unknown | 37 passed and 4 failed. |
| 2026-09-15 | Local owner patch | The local report records three Chromium runs of 41 passed each, 123 cross-browser regression passed, and 21 diagnostics passed under expected-failure semantics. Primary receipts remain unverified. |
| 2026-11-25 | Baseline | Static and discovery checks only. |

---

## Run Tests Locally

F006 is `BLOCKED_AT_ADMISSION`. The commands below document the existing configuration.
Do not execute the suite or trigger workflows until the target, operation, lifecycle, load,
and execution boundaries are established and the owner separately authorizes execution.

Install dependencies:

```bash
npm ci
npx playwright install
```

Run the functional regression suite:

```bash
npm test
```

Run all known-issue diagnostics:

```bash
npm run test:diagnostics
```

Run persona-only diagnostics:

```bash
npm run test:personas
```

Run the complete configured suite:

```bash
npm run test:all
```

Run TypeScript type checking:

```bash
npm run typecheck
```

Check formatting:

```bash
npm run format:check
```

Open the latest Playwright HTML report:

```bash
npm run report
```

On Linux or CI environments, install browser system dependencies with:

```bash
npx playwright install --with-deps
```

---

## Continuous Integration

The existing GitHub Actions workflow is configured for pushes, pull requests, and manual
dispatch. Each job uploads a separate Playwright HTML report artifact and uses read-only repository
permission. The workflow describes configured checks. Historical executions appear above.

The workflow performs:

1. Dependency installation with `npm ci`
2. Playwright browser installation
3. TypeScript type checking
4. Prettier formatting validation
5. Functional regression execution
6. Known-issue diagnostic execution
7. Playwright HTML report upload as workflow artifacts

The CI workflow is available in:

```text
.github/workflows/playwright-regression.yml
```

---

## QA Documentation

### [Test Plan](docs/test-plan.md)

Project scope, test strategy, manual test design, automation mapping, assumptions, and risks.

### [Test Execution Summary](docs/test-execution-summary.md)

Selected execution results, automation status, and known issue scope.

### [Locator Notes](docs/locator-notes.md)

Locator decisions and examples of stable Playwright selector usage.

### [Bug Reports](docs/bug-reports.md)

Evidence-backed defects and persona-specific exploratory findings.

---

## Quality Practices Demonstrated

- Risk-based test prioritization
- Functional regression coverage for a complete e-commerce flow
- Cross-browser test execution
- Reusable test setup without over-engineering
- Locator selection designed to reduce churn
- Clear and user-focused assertions
- Diagnostic outcome reporting and historical expected-failure handling
- Manual and automated test traceability
- Evidence-based bug documentation
- CI integration and HTML reporting
- TypeScript and formatting checks

---

## What I Learned

- How to design and automate end-to-end UI test scenarios with Playwright and TypeScript
- How to select stable locators for reliable UI automation
- How to structure tests by product feature
- How to reuse setup logic without reducing test readability
- How to run tests in Chromium, Firefox, and WebKit
- How to separate functional regression tests from known-risk diagnostic checks
- How to use `test.fail()` responsibly for reproducible known issues
- How to document manual test design and automation coverage
- How to create evidence-backed bug reports
- How to configure GitHub Actions for automated test execution

---

## Project Status

As of 2026-12-02, the corrective candidate was prepared privately for static review.
Execution of this candidate is `NOT_RUN`. Its status is `NOT VERIFIED` for current stability
and `BLOCKED_AT_ADMISSION` for F006.

The candidate documents source-level design and revision-specific historical CI. Inventory
assertions cover the captured set. Full catalog coverage, verification of all seven diagnostic
oracles, and unrestricted execution or reproducibility remain outside the supported claims.

The current implementation includes:

- 41 functional regression scenarios
- 7 known-issue diagnostic scenarios
- 48 automated scenario definitions
- 144 configured browser instances across Chromium, Firefox, and WebKit
- GitHub Actions CI workflow
- Playwright HTML reports
- QA test plan
- Test execution summary
- Locator notes
- Bug reports

---

## Author

Kateryna Yeromenko  
GitHub: [Yeromenko-Kateryna](https://github.com/Yeromenko-Kateryna)
