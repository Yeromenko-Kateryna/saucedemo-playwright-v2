<p align="center">
  <img src="./assets/project-banner.svg" width="100%" alt="SauceDemo Playwright Testing — UI Automation and Regression Testing">
</p>

<h3>Project Overview<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

This QA automation portfolio project uses Playwright and TypeScript to cover the SauceDemo shopping flow from login to order confirmation. Start with the [test plan](./docs/test-plan.md), [inventory tests](./tests/inventory-page.spec.ts), or [bug reports](./docs/bug-reports.md).

**Review scope:** This is a static code-and-evidence case study. Execution remains blocked (F006: `BLOCKED_AT_ADMISSION`). Do not run project commands, test the external demo, or trigger workflows until the target, operations, test data lifecycle, and load limits have been agreed and execution has been separately authorized. The corrected suite was not executed during its accepted verification; current stability is unverified.

<h3>QA Engineering Focus<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

- **Functional regression:** positive and negative login, product navigation and sorting, cart state, checkout validation, price calculations and order completion.
- **Cross-browser configuration:** Chromium, Firefox and WebKit projects with separate regression and diagnostic selection.
- **Locator design:** `data-test` attributes, role-based locators where appropriate and product-card scoping; assertions focus on user-visible behavior.
- **Test structure:** feature-based specs share login and checkout helpers.
- **Risk-based diagnostics:** distinguish known-issue reproduction from incomplete observations, infrastructure errors and unrelated failures.
- **Manual testing and bug reporting:** test cases, execution observations, exploratory input checks and historical evidence linked to documented defects.

<h3>Test Architecture<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

```text
Playwright configuration
  ├─ Chromium / Firefox / WebKit
  ├─ Functional regression (41 definitions)
  └─ Known-issue diagnostics (7 definitions)
       Feature-based specs + shared helpers
       External SauceDemo UI (execution blocked)
       Native test outcomes / HTML reports
```

This is a logical view of the configured suite, not evidence of a current run. See the [Playwright configuration](./playwright.config.ts), [script definitions](./package.json) and [shared helpers](./tests/saucedemo-test-helpers.ts).

Regression excludes `@known-issue`. Diagnostics select it, and `@persona` selects persona cases. The workflow file defines separate jobs and HTML reports. Repository Actions were disabled in the 14 December 2026 preflight.

<h3>Verification Highlights<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

#### Configured coverage

| Area | Regression definitions |
| --- | ---: |
| Login | 4 |
| Inventory | 14 |
| Cart | 6 |
| Checkout Step One | 6 |
| Checkout Overview | 4 |
| Order Complete | 2 |
| Sidebar Menu and Logout | 5 |
| **Functional regression total** | **41** |
| Known-issue diagnostics | 7 |
| **All scenario definitions** | **48** |

Three configured browser projects produce **144 configured instances**: 123 regression and 21 diagnostic. These are configuration counts, not passing executions. Inventory assertions cover the captured set, not independently established full catalog coverage.

#### Historical CI evidence

The accepted earlier baseline [cfe266a](https://github.com/Yeromenko-Kateryna/saucedemo-playwright-v2/commit/cfe266afbe5240397d9dbbccd7d029bbe9c6f438) recorded two cross-browser CI executions on 27 August 2026:

| Historical run | Regression | Diagnostics (expected-failure semantics) |
| --- | --- | --- |
| [33085929139](https://github.com/Yeromenko-Kateryna/saucedemo-playwright-v2/actions/runs/33085929139) | 123 passed | 20 passed, 1 flaky |
| [33087491048](https://github.com/Yeromenko-Kateryna/saucedemo-playwright-v2/actions/runs/33087491048) | 123 passed | 21 passed |

The run and job conclusions are confirmed by historical CI metadata. The numerical results and flaky case are retained as reported historical evidence, not independently revalidated from native logs or reports.

`BUG-INV-006` was flaky in WebKit in the first run; its cause is unknown. Historical diagnostic pass counts use expected-failure semantics and are not counts of independently verified defect reproductions. Neither run verifies the later static corrective revision. See the [execution summary](./docs/test-execution-summary.md) and [detailed historical records](#historical-test-run).

#### Bug investigation and test oracles

| Historical case | Documented observation | Evidence / limitation |
| --- | --- | --- |
| `BUG-CART-001` | Empty-cart checkout completed | [Bug report](./docs/bug-reports.md#bug-cart-001---user-can-complete-checkout-with-an-empty-cart) and [historical screenshots](./docs/evidence/BUG-CART-001). Current terminal classification is qualified. |
| `BUG-COMPLETE-001` | Generated order PDF corrupted Unicode checkout data | [Bug report](./docs/bug-reports.md#bug-complete-001---generated-order-pdf-corrupts-unicode-checkout-data) and [historical PDF evidence](./docs/evidence/BUG-COMPLETE-001), including ASCII control. Manual evidence, not a current automated PDF verification. |
| Persona observations | Product, sorting, cart, checkout and visual behavior | [Documented findings](./docs/bug-reports.md) and [diagnostic source](./tests/persona-risks.spec.ts). Current diagnostic oracles remain limited. |

The seven diagnostics consist of one empty-cart case and six persona cases. Six have source-level phase and outcome annotations; the legacy expected-failure comparison is excluded from explicit outcome counts. A passing native attempt and the matching annotation are both required to count `REPRODUCED` or `NOT_REPRODUCED`. A failed attempt, including teardown failure, does not count. An incomplete observation is not proof of reproduction or resolution.

<h3>Explore the Project<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

**Test design and evidence**

- [Test Plan](./docs/test-plan.md) — scope, strategy, manual cases, automation mapping, assumptions and risks.
- [Test Execution Summary](./docs/test-execution-summary.md) — selected historical execution and exploratory observations.
- [Locator Notes](./docs/locator-notes.md) — selector decisions and scoped locators.
- [Bug Reports](./docs/bug-reports.md) — evidence-backed defects and persona observations.

**Automation implementation**

- [Login](./tests/login-page.spec.ts) and [Inventory](./tests/inventory-page.spec.ts) — authentication, product details and sorting.
- [Cart](./tests/cart-page.spec.ts), [Checkout Step One](./tests/checkout-step-one.spec.ts), [Checkout Overview](./tests/checkout-overview.spec.ts) and [Order Complete](./tests/order-complete.spec.ts) — state transitions, validation and price assertions.
- [Sidebar and logout](./tests/sidebar-menu.spec.ts), [Persona diagnostics](./tests/persona-risks.spec.ts) and [Shared helpers](./tests/saucedemo-test-helpers.ts).
- [CI workflow](./.github/workflows/playwright-regression.yml) — configured jobs, checks and report upload policy; not current runtime evidence.

<h3>Limitations and Scope<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

- The corrected source was accepted for static presentation at [f72118e](https://github.com/Yeromenko-Kateryna/saucedemo-playwright-v2/commit/f72118eb900da25e096b7ad60203172944644937). The external demo is operated by a third party. Keep Actions disabled.
- Historical results apply to the revisions tested. Original reports for the local owner patch remain unverified. Catalog coverage and the criteria for confirming some diagnostics remain limited.

### Historical Test Run

The [archived README at f72118e](https://github.com/Yeromenko-Kateryna/saucedemo-playwright-v2/blob/f72118eb900da25e096b7ad60203172944644937/README.md) contains the detailed coverage list, locator examples, and historical commands for reference only. These commands are not authorized for execution.

<details>
<summary><strong>Technical controls and detailed historical verification</strong></summary>

#### Additional historical execution records

Before v1.0.0 consolidation, a historical run recorded `147 passed (1.3m)` from 49 definitions across three browsers, using three workers. That result belongs to the previous configuration, not the current 48 definitions.

| Date | Revision or scope | Reported results |
| --- | --- | --- |
| 2026-09-14 | Chromium, SHA unknown | 37 passed and 4 failed. |
| 2026-09-15 | Local owner patch | The local report records three Chromium runs of 41 passed each, 123 cross-browser regression passed, and 21 diagnostics passed under expected-failure semantics. Primary receipts remain unverified. |
| 2026-11-25 | Baseline | Static and discovery checks only. |

#### Known-Issue Diagnostics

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

Historical diagnostic pass totals use expected-failure semantics. Known findings and evidence are documented in [Bug Reports](./docs/bug-reports.md).

The configured CI workflow defines dependency and browser installation, type checking and formatting validation in the regression job, regression and diagnostic execution in separate jobs, and separate HTML report uploads with 14-day retention. Read-only repository permissions do not authorize operations against the external demo.

Manual exploratory coverage includes whitespace-only, Unicode, malformed and long checkout inputs, Reset App State and persona-specific behavior. Refer to the original test plan, execution summary and bug reports for the recorded observations.

</details>

<h3>About This Portfolio<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

Personal learning project developed with substantial AI assistance, presented with revision-specific evidence and explicit limitations.

**Kateryna Yeromenko** · Junior QA Engineer / Test Automation

[Back to the QA portfolio](https://github.com/Yeromenko-Kateryna)
