# Test Execution Summary

## Document Purpose

This document tracks selected manual test execution results and automation decisions for the SauceDemo QA Automation portfolio project.

The goal is to separate planned test cases from actual execution results.

This file records the manual observations for test cases that have already been executed. Each result is limited to the scope of its matching test case ID.

---

## Reporting Scope and Evidence

This is a collection of individual execution records, not a single consolidated release run. It contains 44 documented records: 14 Inventory, 7 Cart, 7 Checkout Step One, 5 Checkout Overview, 2 Order Complete, 5 Sidebar Menu, and 4 Persona Exploration cases. Of these records, 38 have a `Passed` status, 1 has a `Failed` status, and 5 exploratory charters have a `Completed` status. Two evidence-backed defects are recorded: `BUG-CART-001` and `BUG-COMPLETE-001`. The remaining documented issues are persona-specific observations or cross-persona observations that require product-context confirmation.

The historical manual notes do not contain an execution date, browser version, operating system, application build, or commit SHA. Those values are intentionally not reconstructed. New execution summaries should record this metadata and link the relevant Playwright HTML report or CI run so that the result can be reproduced.

Automation coverage is maintained separately in [`test-plan.md`](test-plan.md). A test case marked `Automated` here means that a corresponding Playwright test exists; it does not by itself prove the result of a particular automated run.

## Latest Automated Test Run

| Field                | Recorded value                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Date                 | 2026-07-28                                                                                                                     |
| Command              | `npm run test:all`                                                                                                             |
| Scenario definitions | Historical pre-v1.0.0 result: 49                                                                                               |
| Browser executions   | Historical pre-v1.0.0 result: 147 passed                                                                                       |
| Browsers             | Chromium, Firefox, WebKit                                                                                                      |
| Workers              | 3                                                                                                                              |
| Duration             | 1.3 minutes                                                                                                                    |
| Commit SHA           | Local working tree with uncommitted changes; base HEAD `7fc79c9`                                                               |
| Environment          | Windows 10.0.26200.0, Node.js 24.15.0, Playwright 1.61.1                                                                       |
| HTML report          | Locally generated in `playwright-report/`; not committed by design                                                             |
| CI workflow          | [Playwright Checks](https://github.com/Yeromenko-Kateryna/saucedemo-playwright-v2/actions/workflows/playwright-regression.yml) |

The historical run predates v1.0.0 consolidation. The current structure has 41 functional regression scenarios and 7 known-issue diagnostics, for 48 scenario definitions and 144 configured browser executions. `test.fail()` is used only after diagnostic setup and reproduction complete; an unexpected pass fails the run and indicates a possible product fix.

---

## Manual Test Run - Inventory Page

### TC-INV-001 - Verify that Inventory Page is displayed after successful login

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User entered valid username and password.
- Login was successful.
- User was redirected to the Inventory Page.
- Page loaded quickly.
- Product list was visible.
- Cart icon was visible.
- Sorting dropdown was visible.
- Product cards were visible.
- Product names, descriptions, prices, images, and `Add to cart` buttons were visible.

#### Observations

- Some product names and descriptions contain code-like text, for example:
  - `carry.allTheThings()`
  - `Test.allTheThings() T-Shirt (Red)`
- This looks like demo/test content in SauceDemo and is not a blocking issue for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-002 - Verify that product cards contain required information

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- Product name `Sauce Labs Backpack` was visible.
- Product description was visible.
- Product price was visible.
- Product image was visible.
- `Add to cart` button was visible.

#### Observations

- Product name is clickable and opens the product details page.
- Product image is clickable and opens the product details page.
- Product description is not clickable.
- Product price is not clickable.
- Product description contains code-like demo text: `carry.allTheThings()`.
- This looks like SauceDemo demo/test content and is not blocking for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-003 - Verify that user can add one product to the cart

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User clicked `Add to cart` for `Sauce Labs Backpack`.
- The product button changed from `Add to cart` to `Remove`.
- Cart badge appeared and displayed `1`.
- User remained on the Inventory Page.

#### Observations

- The Inventory Page updated the product action and cart badge immediately.
- The same product could not be added again because its action changed to `Remove`.
- Product display inside the Cart Page is covered separately by `TC-CART-001`.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-004 - Verify that user can remove a product from the Inventory Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- The product button displayed `Remove`.
- User clicked `Remove` for `Sauce Labs Backpack`.
- The product button changed back to `Add to cart`.
- Cart badge disappeared.
- User remained on the Inventory Page.

#### Observations

- Removing the product from the Inventory Page updated both the product action and cart badge immediately.
- Product removal directly from the Cart Page is covered separately by `TC-CART-002`.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-005 - Verify that user can add multiple different products to the cart

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- The Backpack button changed to `Remove`.
- User added `Sauce Labs Bike Light` to the cart.
- Cart badge updated to `2`.
- Both product buttons displayed `Remove`.
- User remained on the Inventory Page.

#### Observations

- Adding multiple different products updated the cart badge from `1` to `2`.
- Both products remained in the added state on the Inventory Page.
- Display of multiple products inside the Cart Page is covered separately by `TC-CART-005`.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-006 - Verify that product details page opens from product name

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User found product `Sauce Labs Backpack` on the Inventory Page.
- User clicked product name `Sauce Labs Backpack`.
- Product details page opened.
- Product name `Sauce Labs Backpack` was visible.
- Product description was visible.
- Product price `$29.99` was visible.
- Product image was visible.
- `Add to cart` button was visible.
- `Back to products` button was visible.

#### Observations

- Product details page opened correctly after clicking the product name.
- Product details matched the selected product.
- Product description contains code-like demo text: `carry.allTheThings()`.
- This looks like SauceDemo demo/test content and is not blocking for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-007 - Verify that product details page opens from product image

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User found product `Sauce Labs Backpack` on the Inventory Page.
- User clicked the product image for `Sauce Labs Backpack`.
- Product details page opened.
- Product name `Sauce Labs Backpack` was visible.
- Product description was visible.
- Product price `$29.99` was visible.
- Product image was visible.
- `Add to cart` button was visible.
- `Back to products` button was visible.

#### Observations

- Product details page opened correctly after clicking the product image.
- Product details matched the selected product.
- Product description contains code-like demo text: `carry.allTheThings()`.
- This looks like SauceDemo demo/test content and is not blocking for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-008 - Verify that Back to products button returns user to Inventory Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User found product `Sauce Labs Backpack` on the Inventory Page.
- User clicked product name `Sauce Labs Backpack`.
- Product Details Page opened.
- User clicked `Back to products`.
- Inventory Page opened again.
- Page title `Products` was visible.
- Product list was visible.
- `Sauce Labs Backpack` was visible again on the Inventory Page.

#### Observations

- `Back to products` button returned the user to the Inventory Page correctly.
- Product list was displayed after returning from the Product Details Page.
- Some product names and descriptions contain code-like demo text, for example `carry.allTheThings()` and `Test.allTheThings() T-Shirt (Red)`.
- This looks like SauceDemo demo/test content and is not blocking for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-009 - Verify sorting products by Name A to Z

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User opened the sorting dropdown.
- User selected `Name (Z to A)` first to change the default product order.
- Product order changed.
- User opened the sorting dropdown again.
- User selected `Name (A to Z)`.
- Products were displayed in alphabetical order:
  1. `Sauce Labs Backpack`
  2. `Sauce Labs Bike Light`
  3. `Sauce Labs Bolt T-Shirt`
  4. `Sauce Labs Fleece Jacket`
  5. `Sauce Labs Onesie`
  6. `Test.allTheThings() T-Shirt (Red)`

#### Observations

- Sorting dropdown worked correctly.
- Product order changed after selecting a different sorting option.
- `Name (A to Z)` displayed products in alphabetical ascending order.
- No products disappeared after sorting.
- Product names, images, prices, and `Add to cart` buttons remained visible.
- Some product names contain code-like demo text, for example `Test.allTheThings() T-Shirt (Red)`.
- This looks like SauceDemo demo/test content and is not blocking for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-010 - Verify sorting products by Name Z to A

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User opened the sorting dropdown.
- User selected `Name (Z to A)`.
- Product order changed.
- Products were displayed in descending alphabetical order:
  1. `Test.allTheThings() T-Shirt (Red)`
  2. `Sauce Labs Onesie`
  3. `Sauce Labs Fleece Jacket`
  4. `Sauce Labs Bolt T-Shirt`
  5. `Sauce Labs Bike Light`
  6. `Sauce Labs Backpack`

#### Observations

- Sorting dropdown worked correctly.
- `Name (Z to A)` displayed products in descending alphabetical order.
- No products disappeared after sorting.
- Product names, images, prices, and `Add to cart` buttons remained visible.
- Some product names contain code-like demo text, for example `Test.allTheThings() T-Shirt (Red)`.
- This looks like SauceDemo demo/test content and is not blocking for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-011 - Verify sorting products by Price low to high

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User opened the sorting dropdown.
- User selected `Price (low to high)`.
- Product order changed.
- Products were displayed from lowest price to highest price:
  1. `Sauce Labs Onesie` - `$7.99`
  2. `Sauce Labs Bike Light` - `$9.99`
  3. `Sauce Labs Bolt T-Shirt` - `$15.99`
  4. `Test.allTheThings() T-Shirt (Red)` - `$15.99`
  5. `Sauce Labs Backpack` - `$29.99`
  6. `Sauce Labs Fleece Jacket` - `$49.99`

#### Observations

- Sorting dropdown worked correctly.
- `Price (low to high)` displayed products from the lowest price to the highest price.
- Two products had the same price: `$15.99`.
- Products with the same price were displayed next to each other.
- No products disappeared after sorting.
- Product names, images, prices, and `Add to cart` buttons remained visible.
- Some product names contain code-like demo text, for example `Test.allTheThings() T-Shirt (Red)`.
- This looks like SauceDemo demo/test content and is not blocking for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-012 - Verify sorting products by Price high to low

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User opened the sorting dropdown.
- User selected `Price (high to low)`.
- Product order changed.
- Products were displayed from highest price to lowest price:
  1. `Sauce Labs Fleece Jacket` - `$49.99`
  2. `Sauce Labs Backpack` - `$29.99`
  3. `Sauce Labs Bolt T-Shirt` - `$15.99`
  4. `Test.allTheThings() T-Shirt (Red)` - `$15.99`
  5. `Sauce Labs Bike Light` - `$9.99`
  6. `Sauce Labs Onesie` - `$7.99`

#### Observations

- Sorting dropdown worked correctly.
- `Price (high to low)` displayed products from the highest price to the lowest price.
- Two products had the same price: `$15.99`.
- Products with the same price were displayed next to each other.
- No products disappeared after sorting.
- Product names, images, prices, and `Add to cart` buttons remained visible.
- Some product names contain code-like demo text, for example `Test.allTheThings() T-Shirt (Red)`.
- This looks like SauceDemo demo/test content and is not blocking for this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-013 - Verify cart navigation from Inventory Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User clicked the cart icon in the top-right corner.
- Cart Page was opened.
- URL contained `/cart.html`.
- Page title `Your Cart` was displayed.
- Cart list area was visible.
- `Continue Shopping` button was visible.
- `Checkout` button was visible.

#### Observations

- Cart Page opened successfully from the Inventory Page.
- Cart was empty by default because no products were added before opening the cart.
- `Continue Shopping` button returned the user back to the Inventory Page.
- `Checkout` button allowed the user to continue to the checkout flow even when the cart was empty.
- Empty-cart checkout behavior should be reviewed separately in Cart or Checkout test cases.
- This behavior is not blocking for this test case because `TC-INV-013` only verifies cart navigation from the Inventory Page.

#### Possible Bugs

- None found for this test case.

---

### TC-INV-014 - Verify dynamic contract coverage for all available products

- **Execution type:** Automated
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- Inventory Page contained at least one product.
- Every product currently displayed in the catalog was discovered dynamically.
- For each product:
  - product name was not empty;
  - product description was not empty;
  - product price matched the expected monetary format;
  - product price value was greater than zero;
  - product image was visible;
  - `Add to cart` was available;
  - clicking `Add to cart` changed the action to `Remove`;
  - cart badge displayed `1`;
  - clicking `Remove` restored `Add to cart`;
  - cart badge disappeared;
  - Product Details opened successfully;
  - Product Details name matched the Inventory Page card;
  - Product Details description matched the Inventory Page card;
  - Product Details price matched the Inventory Page card;
  - `Back to products` returned the user to the Inventory Page.
- The test did not depend on a fixed product count or predefined product list.
- The historical complete cross-browser run finished with `147 passed`: 49 scenario definitions across Chromium, Firefox, and WebKit before v1.0.0 consolidation.

#### Observations

- The test automatically includes products added to the catalog later, provided they follow the same product-card contract.
- Existing Backpack tests remain useful as deterministic smoke coverage.
- Full checkout is intentionally not repeated for every product.

#### Possible Bugs

- None found for this test case.

---

## Manual Test Run - Cart Page

### TC-CART-001 - Verify Cart Page with one added product

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User clicked the cart icon.
- Cart Page was opened.
- URL contained `/cart.html`.
- Page title `Your Cart` was displayed.
- Cart contained one product: `Sauce Labs Backpack`.
- Product quantity was `1`.
- Product name was displayed.
- Product description was displayed.
- Product price `$29.99` was displayed.
- `Remove` button was visible.
- `Continue Shopping` button was visible.
- `Checkout` button was visible.

#### Observations

- Cart Page displayed the added product correctly.
- Product quantity, name, description, price, and Remove button matched the selected product.
- Cart badge still displayed `1` on the Cart Page.
- Cart Page navigation controls were visible.
- Product image is not displayed on the Cart Page, which appears to be expected SauceDemo behavior.

#### Possible Bugs

- None found for this test case.

---

### TC-CART-002 - Verify removing product from Cart Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User clicked the cart icon.
- Cart Page was opened.
- Cart Page displayed `Sauce Labs Backpack`.
- User clicked the `Remove` button for `Sauce Labs Backpack`.
- `Sauce Labs Backpack` was removed from the cart.
- Cart badge disappeared.
- Cart Page remained opened.
- Page title `Your Cart` was displayed.
- Cart list area remained visible.
- `Continue Shopping` button was visible.
- `Checkout` button was visible.

#### Observations

- Product was removed from the Cart Page successfully.
- Cart badge disappeared after removing the only product.
- Cart Page remained opened after product removal.
- Cart Page controls remained visible.
- `Checkout` button remained visible even when the cart became empty.
- Empty-cart checkout behavior should be reviewed separately in Cart or Checkout test cases.

#### Possible Bugs

- None found for this test case.

---

### TC-CART-003 - Verify Continue Shopping button from Cart Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User clicked the cart icon.
- Cart Page was opened.
- User clicked `Continue Shopping`.
- Inventory Page was opened again.
- URL contained `/inventory.html`.
- Page title `Products` was displayed.
- Product list was visible.
- Cart badge still displayed `1`.
- `Sauce Labs Backpack` remained added to the cart.
- `Remove` button was displayed for `Sauce Labs Backpack`.

#### Observations

- `Continue Shopping` button returned the user from Cart Page to Inventory Page successfully.
- Cart state was preserved after returning to Inventory Page.
- Cart badge still displayed `1`.
- `Sauce Labs Backpack` remained in the added state.
- The product button still displayed `Remove`.

#### Possible Bugs

- None found for this test case.

---

### TC-CART-004 - Verify Checkout button from Cart Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User clicked the cart icon.
- Cart Page was opened.
- `Checkout` button was visible.
- User clicked `Checkout`.
- Checkout Step One Page was opened.
- URL contained `/checkout-step-one.html`.
- Page title `Checkout: Your Information` was displayed.
- First Name field was visible.
- Last Name field was visible.
- Postal Code field was visible.
- `Continue` button was visible.
- `Cancel` button was visible.

#### Observations

- Checkout button redirected the user from Cart Page to Checkout Step One Page successfully.
- Checkout form fields were displayed correctly.
- Cart badge still displayed `1` on Checkout Step One Page.
- Clicking `Continue` without filling required fields showed validation error `Error: First Name is required`.
- Empty-field validation should be covered separately in Checkout Step One test cases.
- This validation behavior is not blocking for `TC-CART-004`.

#### Possible Bugs

- None found for this test case.

---

### TC-CART-005 - Verify Cart Page with multiple added products

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User added `Sauce Labs Backpack` to the cart.
- User added `Sauce Labs Bike Light` to the cart.
- Cart badge displayed `2`.
- User clicked the cart icon.
- Cart Page was opened.
- URL contained `/cart.html`.
- Page title `Your Cart` was displayed.
- Cart badge still displayed `2`.
- Cart contained two products: `Sauce Labs Backpack` and `Sauce Labs Bike Light`.
- Both product quantities were `1`.
- Both product names were displayed.
- Both product descriptions were displayed.
- Product prices were displayed:
  - `Sauce Labs Backpack` - `$29.99`
  - `Sauce Labs Bike Light` - `$9.99`
- Remove buttons were visible for both products.
- `Continue Shopping` button was visible.
- `Checkout` button was visible.

#### Observations

- Cart Page displayed both added products correctly.
- Each product was displayed as a separate cart item.
- Both products had quantity `1`.
- Cart badge correctly displayed `2`.
- Product images were not displayed on the Cart Page, which appears to be expected SauceDemo behavior.

#### Possible Bugs

- None found for this test case.

---

### TC-CART-006 - Verify empty Cart Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page without adding any products.
- Cart badge was not displayed on the Inventory Page.
- User clicked the cart icon.
- Cart Page was opened.
- URL contained `/cart.html`.
- Page title `Your Cart` was displayed.
- Cart list area was visible.
- No cart items were displayed.
- Cart badge was not displayed on the Cart Page.
- `Continue Shopping` button was visible.
- `Checkout` button was visible.

#### Observations

- The empty Cart Page displayed the cart column labels and navigation controls correctly.
- No dedicated message such as `Your cart is empty` was displayed.
- The absence of an empty-state message is a UX observation and is not a failure because such a message is not required by `TC-CART-006`.

#### Possible Bugs

- None found for this test case.

---

### TC-CART-007 - Known-issue diagnostic: checkout can be completed with an empty cart

- **Execution type:** Manual / Exploratory
- **Status:** Failed
- **Automation decision:** Automated as a known-issue diagnostic; excluded from standard regression
- **Related defect:** BUG-CART-001

#### Actual Result

- User logged in as `standard_user`.
- User opened the Cart Page with no products added.
- No cart items were displayed.
- Cart badge was not displayed.
- The `Checkout` button was enabled.
- User clicked `Checkout`.
- Checkout Step One opened successfully.
- User entered valid checkout information.
- User clicked `Continue`.
- Checkout Overview opened with no products.
- Item total was displayed as `$0`.
- Tax was displayed as `$0.00`.
- Total was displayed as `$0.00`.
- The `Finish` button was enabled.
- User clicked `Finish`.
- User was redirected to `/checkout-complete.html`.
- Page title `Checkout: Complete!` was displayed.
- Success heading `Thank you for your order!` was displayed.

#### Expected Result

- The application prevents checkout of an empty cart.
- User cannot complete an order containing no products.
- A validation message is displayed or the relevant checkout action is disabled.
- The Order Complete Page is not displayed.

#### Observations

- No validation was applied on the Cart Page, Checkout Step One, or Checkout Overview.
- The application accepted an empty order with a total value of `$0.00`.
- The issue was reproduced through the complete checkout flow.

#### Possible Bugs

- `BUG-CART-001` — User can complete checkout with an empty cart.

---

## Manual Test Run - Checkout Step One

### TC-CHK1-001 - Verify that Checkout Step One form is displayed

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added one product to the cart.
- Cart badge displayed `1`.
- User opened the Cart Page.
- User clicked the `Checkout` button.
- Checkout Step One Page was opened.
- URL contained `/checkout-step-one.html`.
- Page title `Checkout: Your Information` was displayed.
- `First Name` field was visible.
- `Last Name` field was visible.
- `Zip/Postal Code` field was visible.
- `Cancel` button was visible.
- `Continue` button was visible.
- `Swag Labs` logo was visible.
- Cart icon was visible.
- Cart badge still displayed `1`.
- No validation error was displayed immediately after opening the page.

#### Observations

- The checkout form contains only first name, last name, and postal code fields.
- A real checkout or delivery form would normally require additional customer or address information, but SauceDemo uses a simplified demo flow.
- The horizontal divider above the navigation buttons is limited to the main content container instead of extending across the full viewport.
- The form layout changes according to viewport width and remains usable in both observed layouts.
- These are UX and product-design observations and do not cause this test case to fail.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK1-002 - Verify error message when first name is missing

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added one product to the cart.
- User opened Checkout Step One.
- `First Name` field was left empty.
- `Last Name` field was filled with `Tester`.
- `Zip/Postal Code` field was filled with `12345`.
- User clicked the `Continue` button.
- URL remained `/checkout-step-one.html`.
- Error message `Error: First Name is required` was displayed.
- `First Name` field remained empty.
- `First Name` placeholder and underline were highlighted in red.
- A red validation icon was displayed next to the `First Name` field.
- `Last Name` value `Tester` was preserved.
- `Zip/Postal Code` value `12345` was preserved.
- Cart badge still displayed `1`.
- `Cancel` and `Continue` buttons remained available.

#### Observations

- The page prevented navigation to Checkout Overview when the required `First Name` field was empty.
- The entered values in the other fields were preserved after validation failed.
- Red validation icons were displayed next to all three form fields, although the error message referred only to the missing `First Name`.
- This may make it appear that all fields are invalid, even though `Last Name` and `Zip/Postal Code` contain valid values.
- This is recorded as a UX observation and does not cause the test case to fail.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK1-003 - Verify error message when Last Name is missing

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added one product to the cart.
- User opened Checkout Step One.
- `First Name` field was filled with `Katia`.
- `Last Name` field was left empty.
- `Zip/Postal Code` field was filled with `12345`.
- User clicked the `Continue` button.
- URL remained `/checkout-step-one.html`.
- Error message `Error: Last Name is required` was displayed.
- `First Name` value `Katia` was preserved.
- `Last Name` field remained empty.
- `Last Name` placeholder and underline were highlighted in red.
- A red validation icon was displayed next to the `Last Name` field.
- `Zip/Postal Code` value `12345` was preserved.
- Cart badge still displayed `1`.
- `Cancel` and `Continue` buttons remained available.

#### Observations

- The page prevented navigation to Checkout Overview when the required `Last Name` field was empty.
- The entered values in the other fields were preserved after validation failed.
- Red validation icons were displayed next to all three form fields, although the error message referred only to the missing `Last Name`.
- This may make it appear that all fields are invalid, even though `First Name` and `Zip/Postal Code` contain valid values.
- This is recorded as a UX observation and does not cause the test case to fail.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK1-004 - Verify error message when Postal Code is missing

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added one product to the cart.
- User opened Checkout Step One.
- `First Name` field was filled with `Katia`.
- `Last Name` field was filled with `Tester`.
- `Zip/Postal Code` field was left empty.
- User clicked the `Continue` button.
- URL remained `/checkout-step-one.html`.
- Error message `Error: Postal Code is required` was displayed.
- `First Name` value `Katia` was preserved.
- `Last Name` value `Tester` was preserved.
- `Zip/Postal Code` field remained empty.
- `Zip/Postal Code` placeholder and underline were highlighted in red.
- A red validation icon was displayed next to the `Zip/Postal Code` field.
- Cart badge still displayed `1`.
- `Cancel` and `Continue` buttons remained available.

#### Observations

- The page prevented navigation to Checkout Overview when the required `Zip/Postal Code` field was empty.
- The entered values in the other fields were preserved after validation failed.
- Red validation icons were displayed next to all three form fields, although the error message referred only to the missing `Zip/Postal Code`.
- This may make it appear that all fields are invalid, even though `First Name` and `Last Name` contain valid values.
- This is recorded as a UX observation and does not cause the test case to fail.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK1-005 - Verify that user can continue with valid checkout information

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User opened the Cart Page.
- User clicked the `Checkout` button.
- User entered `Katia` in the `First Name` field.
- User entered `Tester` in the `Last Name` field.
- User entered `12345` in the `Zip/Postal Code` field.
- User clicked the `Continue` button.
- User was redirected to `/checkout-step-two.html`.
- Page title `Checkout: Overview` was displayed.
- `Sauce Labs Backpack` was visible.
- Product quantity was `1`.
- Product price `$29.99` was displayed.
- Cart badge still displayed `1`.
- `Payment Information` section was visible.
- `Shipping Information` section was visible.
- `Price Total` section was visible.
- Item total was `$29.99`.
- Tax was `$2.40`.
- Total price was `$32.39`.
- `Cancel` button was visible.
- `Finish` button was visible.
- No validation error was displayed.

#### Observations

- The product description begins with code-like demo text: `carry.allTheThings()`.
- Similar code-like content is used elsewhere in SauceDemo and is treated as demo data rather than a functional defect.
- The checkout data entered on the previous page is not displayed on Checkout Overview.
- This test verifies successful navigation only; detailed Checkout Overview validation is covered by separate test cases.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK1-006 - Verify that Cancel returns user to Cart Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User opened the Cart Page.
- User clicked the `Checkout` button.
- Checkout Step One Page was opened.
- URL contained `/checkout-step-one.html`.
- Page title `Checkout: Your Information` was displayed.
- User left the checkout information fields empty.
- User clicked the `Cancel` button.
- User was redirected to `/cart.html`.
- Page title `Your Cart` was displayed.
- `Sauce Labs Backpack` remained in the cart.
- Product quantity remained `1`.
- Product price `$29.99` was displayed.
- Cart badge still displayed `1`.
- `Continue Shopping` button was visible.
- `Checkout` button was visible.

#### Observations

- Clicking `Cancel` returned the user from Checkout Step One to the Cart Page successfully.
- The cart state was preserved after cancelling checkout.
- `Sauce Labs Backpack` remained in the cart.
- Cart badge still displayed `1`.
- Checkout information fields did not need to be completed before using the `Cancel` button.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK1-007 - Explore checkout input validation boundaries

- **Execution type:** Exploratory
- **Status:** Completed
- **Automation decision:** Partially automated
- **Related defect:** `BUG-COMPLETE-001`

#### Charter

Investigate how Checkout Step One handles malformed, international, whitespace-only, mixed-character, and very long values.

#### Test Data Explored

- whitespace-only values in all three fields;
- punctuation-only values such as `---`;
- Cyrillic and Unicode text;
- numeric values in First Name and Last Name;
- alphabetic values in Zip/Postal Code;
- mixed-character values;
- very long Cyrillic text in all three fields;
- ASCII control data: `Katia`, `Tester`, `12345`.

#### Actual Result

- Fully empty fields were rejected by the existing required-field validation.
- Values containing only spaces were accepted.
- Punctuation-only values were accepted.
- Cyrillic and Unicode values were accepted.
- Numeric values in the name fields were accepted.
- Alphabetic values in Zip/Postal Code were accepted.
- Very long values were accepted.
- The user could continue to Checkout Overview.
- Checkout Overview did not display the submitted customer information.
- All explored values were accepted by Checkout Step One.
- The very long Unicode-input scenario was completed through Order Complete and PDF generation.
- Generated PDFs displayed ASCII checkout data correctly.
- Generated PDFs corrupted Cyrillic and mixed Unicode checkout data.

#### Findings

- The form validates field presence but does not normalize or validate meaningful content.
- No trimming behavior was observed for whitespace-only values.
- No practical maximum-length restriction was observed during exploration.
- Lack of strict format validation is not automatically treated as a defect because no formal field-format specification is available.
- Unicode corruption in generated PDFs is a confirmed defect tracked as `BUG-COMPLETE-001`.

#### Evidence

- [Unicode PDF defect report](bug-reports.md#bug-complete-001---generated-order-pdf-corrupts-unicode-checkout-data)
- [Corrupted long Cyrillic PDF](evidence/BUG-COMPLETE-001/01-corrupted-cyrillic-long-input.pdf)
- [Corrupted mixed Unicode PDF](evidence/BUG-COMPLETE-001/02-corrupted-mixed-unicode-input.pdf)
- [Correct ASCII control PDF](evidence/BUG-COMPLETE-001/03-correct-ascii-control.pdf)

#### Automation Recommendation

- Add focused coverage for whitespace-only required fields.
- Consider PDF Unicode automation only if download and PDF-content verification can be implemented reliably.
- Do not create separate end-to-end tests for every malformed input combination.

---

## Manual Test Run - Checkout Overview

### TC-CHK2-001 - Verify that Checkout Overview is displayed

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User opened the Cart Page.
- User clicked the `Checkout` button.
- User entered `Katia` in the `First Name` field.
- User entered `Tester` in the `Last Name` field.
- User entered `12345` in the `Zip/Postal Code` field.
- User clicked the `Continue` button.
- User was redirected to `/checkout-step-two.html`.
- Page title `Checkout: Overview` was displayed.
- `Payment Information` section was visible.
- `Shipping Information` section was visible.
- `Price Total` section was visible.
- `Cancel` button was visible.
- `Finish` button was visible.
- Cart badge still displayed `1`.
- No validation error was displayed.

#### Observations

- Checkout Overview opened successfully after submitting valid checkout information.
- The page displayed the main order summary sections and navigation controls.
- Product information and price calculations were visible but are validated separately in `TC-CHK2-002` and `TC-CHK2-003`.
- The checkout information entered on Checkout Step One was not displayed on Checkout Overview.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK2-002 - Verify that selected product is displayed on Checkout Overview

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User opened the Cart Page.
- User clicked the `Checkout` button.
- User entered `Katia` in the `First Name` field.
- User entered `Tester` in the `Last Name` field.
- User entered `12345` in the `Zip/Postal Code` field.
- User clicked the `Continue` button.
- User was redirected to `/checkout-step-two.html`.
- Page title `Checkout: Overview` was displayed.
- Exactly one product was displayed.
- Product name `Sauce Labs Backpack` was displayed.
- Product quantity was `1`.
- Product description was displayed.
- Product price `$29.99` was displayed.
- Cart badge still displayed `1`.

#### Observations

- The selected product was preserved throughout the checkout flow.
- Product name, quantity, description, and price matched the product added on the Inventory Page.
- The product description begins with code-like demo text: `carry.allTheThings()`.
- Similar code-like content is used elsewhere in SauceDemo and is treated as demo data rather than a functional defect.
- Price summary calculations are validated separately in `TC-CHK2-003`.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK2-003 - Verify price summary calculations

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added `Sauce Labs Backpack` to the cart.
- User proceeded through Checkout Step One with valid checkout information.
- User was redirected to `/checkout-step-two.html`.
- Product price displayed `$29.99`.
- Item total displayed `$29.99`.
- Tax displayed `$2.40`.
- Total displayed `$32.39`.
- Item total matched the selected product price.
- Total matched the sum of item total and tax: `$29.99 + $2.40 = $32.39`.

#### Observations

- The price summary was displayed correctly.
- All monetary values were displayed with two decimal places.
- The displayed total was arithmetically correct.
- The manual result matches the expected calculation defined in `TC-CHK2-003`.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK2-004 - Verify that Finish button completes the order

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Consolidated into `TC-COMPLETE-001`; no duplicate automation retained

#### Actual Result

- User logged in as `standard_user`.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User opened the Cart Page.
- User clicked the `Checkout` button.
- User entered `Katia` in the `First Name` field.
- User entered `Tester` in the `Last Name` field.
- User entered `12345` in the `Zip/Postal Code` field.
- User clicked the `Continue` button.
- User reached `/checkout-step-two.html`.
- `Checkout: Overview` was displayed.
- `Finish` button was visible.
- User clicked the `Finish` button.
- User was redirected to `/checkout-complete.html`.
- Page title `Checkout: Complete!` was displayed.
- Cart badge was no longer displayed.
- Confirmation message `Thank you for your order!` was visible.
- Order dispatch message was visible.
- `Back Home` button was visible.
- `Generate PDF order` button was visible.
- No error was displayed.

#### Observations

- This test verifies that clicking `Finish` completes the order and opens the Order Complete Page.
- Detailed validation of the Order Complete Page belongs to `TC-COMPLETE-001`.

#### Possible Bugs

- None found for this test case.

---

### TC-CHK2-005 - Verify that Cancel button returns user to Inventory Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added `Sauce Labs Backpack` to the cart.
- Cart badge displayed `1`.
- User proceeded through Checkout Step One with valid checkout information.
- User reached `/checkout-step-two.html`.
- Page title `Checkout: Overview` was displayed.
- User clicked the `Cancel` button.
- User was redirected to `/inventory.html`.
- Page title `Products` was displayed.
- Cart badge still displayed `1`.
- `Sauce Labs Backpack` remained added to the cart.
- The product action button displayed `Remove`.

#### Observations

- Cancel navigation from Checkout Overview returned the user directly to the Inventory Page.
- The cart state was preserved after cancelling checkout.
- The selected product remained in the added state.

#### Possible Bugs

- None found for this test case.

---

## Manual Test Run - Order Complete Page

### TC-COMPLETE-001 - Verify that order completion message is displayed

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User added `Sauce Labs Backpack` to the cart.
- User completed Checkout Step One with valid information.
- User reached Checkout Overview.
- User clicked the `Finish` button.
- User was redirected to `/checkout-complete.html`.
- Page title `Checkout: Complete!` was displayed.
- Success heading `Thank you for your order!` was displayed.
- Success message `Your order has been dispatched, and will arrive just as fast as the pony can get there!` was displayed.
- The `Back Home` button was visible.

#### Observations

- The Order Complete Page clearly confirmed successful checkout completion.
- A `Generate PDF order` button was also displayed, but its behavior is outside the scope of this test case.

#### Possible Bugs

- None found for this test case.

---

### TC-COMPLETE-002 - Verify that Back Home button returns user to Inventory Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User completed checkout successfully.
- User reached `/checkout-complete.html`.
- Page title `Checkout: Complete!` was displayed.
- User clicked the `Back Home` button.
- User was redirected to `/inventory.html`.
- Page title `Products` was displayed.
- Inventory list was visible.
- Cart badge was not displayed.
- `Sauce Labs Backpack` displayed the `Add to cart` button.

#### Observations

- Back Home navigation returned the user directly to the Inventory Page.
- The completed order cleared the cart state.
- The previously purchased product returned to the default `Add to cart` state.

#### Possible Bugs

- None found for this test case.

---

## Manual Test Run - Sidebar Menu and Navigation

### TC-MENU-001 - Verify that sidebar menu opens

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User clicked the menu button.
- The sidebar menu opened successfully.
- The following menu items were visible:
  - `All Items`;
  - `About`;
  - `Logout`;
  - `Reset App State`.
- The close button was visible.
- The product list remained visible beside the opened sidebar.

#### Observations

- Sidebar content was readable.
- No menu text was truncated.
- No overlapping or broken UI elements were observed.
- The opened menu state was visually clear.

#### Possible Bugs

- None found for this test case.

---

### TC-MENU-002 - Verify that sidebar menu can be closed

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Inventory Page.
- User opened the sidebar menu.
- User clicked the close button.
- The sidebar menu closed successfully.
- `All Items` was no longer visible.
- `About` was no longer visible.
- `Logout` was no longer visible.
- `Reset App State` was no longer visible.
- The `Open Menu` button was available again.
- User remained on `/inventory.html`.
- Page title `Products` remained visible.

#### Observations

- Closing the sidebar did not navigate away from the Inventory Page.
- The product list remained available after the menu was closed.
- No visual defects were observed during the close animation.

#### Possible Bugs

- None found for this test case.

---

### TC-MENU-003 - Verify that All Items menu item opens Inventory Page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the Product Details Page for `Sauce Labs Backpack`.
- Product Details URL contained `/inventory-item.html?id=4`.
- User opened the sidebar menu.
- User clicked `All Items`.
- User was redirected to `/inventory.html`.
- Page title `Products` was displayed.
- Inventory list was visible.
- Sidebar menu closed after navigation.

#### Observations

- `All Items` returned the user from Product Details to the Inventory Page.
- Navigation completed without errors.
- The Inventory Page loaded with all product cards visible.
- No visual or functional defects were observed.

#### Possible Bugs

- None found for this test case.

---

### TC-MENU-004 - Verify that About menu item opens Sauce Labs page

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the sidebar menu.
- User clicked `About`.
- User was redirected away from SauceDemo.
- Final URL was `https://saucelabs.com/`.
- The Sauce Labs website loaded successfully.
- Sauce Labs branding and page content were visible.
- No browser error page was displayed.

#### Observations

- `About` performs external navigation in the same browser tab.
- The destination path and external page content may change independently of SauceDemo.
- The stable requirement for this case is navigation to the `saucelabs.com` domain.

#### Possible Bugs

- None found for this test case.

---

### TC-MENU-005 - Verify that Logout menu item logs user out

- **Execution type:** Manual
- **Status:** Passed
- **Automation decision:** Automated

#### Actual Result

- User logged in as `standard_user`.
- User opened the sidebar menu.
- User clicked `Logout`.
- User was redirected from `/inventory.html` to `https://www.saucedemo.com/`.
- Username field was visible.
- Password field was visible.
- Login button was visible.
- Inventory Page was no longer displayed.
- After refreshing the page, the user remained on the Login Page.

#### Observations

- Logout removes access to the authenticated Inventory Page.
- Refreshing the page does not restore the previous authenticated session.
- The Login Page URL uses the root path `/`.

#### Possible Bugs

- None found for this test case.

---

## Exploratory Test Run - Personas

### TC-PERSONA-001 - Explore critical user flows as problem_user

- **Execution type:** Exploratory
- **Status:** Completed
- **Automation decision:** Two selected risk scenarios are automated as known expected failures: `BUG-INV-001` and `BUG-CHK1-001`.
- **User:** `problem_user`

#### Charter

Compare the behavior of `problem_user` with the working behavior already established for `standard_user`.

#### Actual Result

- Login succeeded.
- Inventory Page opened successfully.
- All six product cards displayed the same unrelated dog image.
- Product names, descriptions, and prices on the Inventory Page remained different.
- None of the six product cards opened its corresponding Product Details page.

#### Product Details Routing Results

| Selected product                  | Opened URL                  | Actual Product Details content                                               |
| --------------------------------- | --------------------------- | ---------------------------------------------------------------------------- |
| Sauce Labs Backpack               | `/inventory-item.html?id=5` | Sauce Labs Fleece Jacket                                                     |
| Sauce Labs Bike Light             | `/inventory-item.html?id=1` | Sauce Labs Bolt T-Shirt                                                      |
| Sauce Labs Bolt T-Shirt           | `/inventory-item.html?id=2` | Sauce Labs Onesie                                                            |
| Sauce Labs Fleece Jacket          | `/inventory-item.html?id=6` | `ITEM NOT FOUND`, unrelated description, invalid price `$√-1`, and dog image |
| Sauce Labs Onesie                 | `/inventory-item.html?id=3` | Test.allTheThings() T-Shirt (Red)                                            |
| Test.allTheThings() T-Shirt (Red) | `/inventory-item.html?id=4` | Sauce Labs Backpack                                                          |

#### Cart and Product Action Results

- Add and Remove behavior was inconsistent.
- Some products could be added from the Inventory Page.
- Some `Add to cart` buttons did not respond.
- Some `Remove` buttons did not respond.
- Products could still be removed from the Cart Page.
- Product Details did not always reflect the current cart state.
- A product could already be present in the cart while Product Details still displayed `Add to cart`.

#### Sorting Results

- The sort control was visible.
- Switching sorting options did not work as expected.
- Product order did not reliably change.

#### Checkout Results

- Checkout Step One opened.
- First Name accepted input.
- Zip/Postal Code accepted input.
- Last Name received focus but did not preserve typed characters.
- Clicking `Continue` displayed `Error: Last Name is required`.
- Checkout could not proceed to Checkout Overview.

#### Findings

- Multiple independent defects affect `problem_user`.
- Product identity is not preserved between Inventory and Product Details.
- Inventory images are incorrectly mapped.
- Add and Remove actions are inconsistent.
- Sorting does not function correctly.
- Checkout is blocked by the Last Name field.

#### Automation Recommendation

Automate only stable, high-risk scenarios:

- incorrect Inventory Page images;
- incorrect Product Details routing;
- Last Name input blocking checkout;
- non-functional sorting;
- selected reproducible Add/Remove failures.

Do not duplicate the complete `standard_user` regression suite.

---

### TC-PERSONA-002 - Explore navigation performance as performance_glitch_user

- **Execution type:** Exploratory
- **Status:** Completed
- **Automation decision:** Not automated
- **User:** `performance_glitch_user`

#### Charter

Compare navigation response times for `performance_glitch_user` with the normal behavior established for `standard_user`.

#### Actual Result

- Login credentials were accepted.
- The browser URL changed to `/inventory.html` quickly, but the Inventory Page required approximately 10 seconds to become visually ready.
- Opening Product Details was fast.
- Add and Remove actions were fast.
- Returning from Product Details through `Back to products` required approximately 10 seconds.
- Product sorting worked, but applying another sorting option required approximately 10 seconds.
- Opening the Cart Page was fast.
- Returning through `Continue Shopping` required approximately 10 seconds.
- Opening Checkout Step One was fast.
- Continuing to Checkout Overview was fast.
- Completing the order through `Finish` was fast.
- Returning through `Back Home` required approximately 10 seconds.
- `Cancel` navigation from Checkout Step One required approximately 10 seconds.
- `Cancel` navigation from Checkout Overview required approximately 10 seconds.
- Sidebar Menu opened quickly, and `All Items`, `About`, `Logout`, and `Reset App State` responded quickly.
- Returning from the external About page back to the Inventory Page required approximately 10 seconds.
- During slow transitions, the destination URL appeared before the target page became visually ready.
- No new persona-specific functional blocker was found.
- The complete checkout flow remained functional.

#### Transition Results

| Action                        | Observed behavior                    |
| ----------------------------- | ------------------------------------ |
| Login → Inventory             | Approximately 10-second visual delay |
| Inventory → Product Details   | Fast                                 |
| Product Details → Inventory   | Approximately 10-second delay        |
| Apply sorting                 | Works after approximately 10 seconds |
| Add / Remove product          | Fast                                 |
| Inventory → Cart              | Fast                                 |
| Cart → Continue Shopping      | Approximately 10-second delay        |
| Cart → Checkout Step One      | Fast                                 |
| Checkout Step One → Continue  | Fast                                 |
| Checkout Step One → Cancel    | Approximately 10-second delay        |
| Checkout Overview → Finish    | Fast                                 |
| Checkout Overview → Cancel    | Approximately 10-second delay        |
| Order Complete → Back Home    | Approximately 10-second delay        |
| Open Sidebar Menu             | Fast                                 |
| Sidebar → All Items           | Fast                                 |
| Sidebar → About               | Fast                                 |
| Return from About → Inventory | Approximately 10-second delay        |
| Sidebar → Logout              | Fast                                 |
| Sidebar → Reset App State     | Fast                                 |

#### Findings

- Performance degradation was selective rather than global.
- Slow behavior primarily affected transitions that returned or navigated to the Inventory Page.
- URL change alone did not indicate that the destination page was ready for interaction.
- Core cart and checkout actions remained functional.
- Existing shared behaviors were not treated as new persona-specific defects:
  - empty-cart checkout is already tracked as `BUG-CART-001`;
  - weak checkout input validation is already covered by `TC-CHK1-007`;
  - code-like catalog text is shared with `standard_user` and treated as demo content.

#### Risk Assessment

- Users may believe the application is frozen.
- Repeated clicks during the delay may create unintended interactions.
- Automated tests that assert only the URL may continue before the page is ready.
- Repeated delays significantly increase navigation time.

#### Automation Recommendation

- Keep this charter exploratory because there is no agreed performance SLA.
- Future navigation checks should measure destination page readiness, not URL change alone.
- Avoid duplicating the complete `standard_user` regression suite.

---

### TC-PERSONA-003 - Explore functional failures as error_user

- **Execution type:** Exploratory
- **Status:** Completed
- **Automation decision:** Two selected risk scenarios are automated as known expected failures: `BUG-INV-004` and `BUG-CHK2-001`.
- **User:** `error_user`

#### Charter

Explore functional failures specific to `error_user` across the main shopping flow.

#### Actual Result

- Login credentials were accepted.
- Inventory Page opened successfully.
- Sidebar Menu opened and its navigation items worked.
- Selecting any sorting option displayed:
  `Sorting is broken! This error has been reported to Backtrace.`
- Product sorting was not applied.
- Inventory Add and Remove actions behaved inconsistently:
  - some products could be added;
  - some buttons did not respond;
  - the same action sometimes worked on another attempt.
- Removing products from the Cart Page worked.
- `Continue Shopping` and `Checkout` worked.
- `Reset App State` cleared the cart, but stale `Remove` buttons could remain on the Inventory Page.
- All six Product Details pages opened with the correct name, price, and image.
- Product descriptions were missing from all six Product Details pages.
- First Name and Postal Code accepted input.
- Last Name received focus but did not preserve typed characters.
- A fully empty form displayed `Error: First Name is required`.
- Checkout Overview opened after First Name and Postal Code were entered, even though Last Name remained empty.
- Checkout Overview displayed the selected products and calculated totals.
- `Cancel` worked.
- `Finish` appeared enabled but did not respond.
- Repeated clicks on `Finish` caused no visible change.
- No alert appeared.
- The URL remained `/checkout-step-two.html`.
- The order could not be completed.

#### Functional Results

| Area              | Action                        | Observed behavior                               |
| ----------------- | ----------------------------- | ----------------------------------------------- |
| Login             | Log in as `error_user`        | Successful                                      |
| Sidebar Menu      | Open and use menu items       | Worked                                          |
| Sorting           | Select any option             | Alert displayed; sorting not applied            |
| Inventory         | Add product                   | Inconsistent                                    |
| Inventory         | Remove product                | Inconsistent                                    |
| Cart              | Remove product                | Worked                                          |
| Cart              | Continue Shopping             | Worked                                          |
| Cart              | Checkout                      | Worked                                          |
| Reset App State   | Clear application state       | Cart cleared; stale `Remove` state could remain |
| Product Details   | Open all six products         | Correct products opened                         |
| Product Details   | Validate description          | Missing for all six products                    |
| Checkout Step One | Enter First Name              | Worked                                          |
| Checkout Step One | Enter Last Name               | Input was not preserved                         |
| Checkout Step One | Enter Postal Code             | Worked                                          |
| Checkout Step One | Submit empty form             | `Error: First Name is required`                 |
| Checkout Step One | Continue with empty Last Name | Checkout Overview opened                        |
| Checkout Overview | Validate order information    | Displayed correctly                             |
| Checkout Overview | Cancel                        | Worked                                          |
| Checkout Overview | Finish                        | No response; order not completed                |

#### Findings

- Sorting is unavailable for `error_user`.
- Product descriptions are missing from Product Details.
- Last Name input is broken.
- Checkout permits progression with an empty Last Name.
- `Finish` blocks final order completion.
- Reset App State can leave stale Inventory controls.
- Inventory Add and Remove behavior is intermittent and is not yet treated as a separate confirmed deterministic defect.
- Cart Page removal remains functional.
- Code-like catalog text is shared with `standard_user` and is not treated as a persona-specific defect.

#### Risk Assessment

- Users cannot sort the catalog.
- Product Details omit product information.
- Incomplete customer data can reach Checkout Overview.
- Inventory state may not match cart state.
- Users cannot finish the order.
- Browser alerts and intermittent controls create automation instability.

#### Automation Recommendation

- Keep missing Product Details description, Last Name behavior, incomplete-data continuation, and stale Reset App State controls exploratory.
- Keep intermittent Add and Remove behavior under exploratory observation until a deterministic reproduction path is identified.

---

### TC-PERSONA-004 - Explore visual and pricing defects as visual_user

- **Execution type:** Exploratory
- **Status:** Completed
- **Automation decision:** Two selected risk scenarios are automated as known expected failures: `BUG-INV-006` and `BUG-INV-007`.
- **User:** `visual_user`

#### Charter

Explore visual, layout, pricing, image, calculation-display, and state-consistency defects specific to `visual_user` across the main shopping flow.

#### Actual Result

- Login credentials were accepted.
- Inventory Page opened successfully.
- Product sorting worked.
- Inventory Page prices changed after reload, revisit, and sorting.
- All six products displayed unstable random prices.
- Some prices used inconsistent decimal formatting.
- Product Details displayed normal static prices.
- Cart Page displayed normal static prices.
- Checkout Overview displayed normal static prices.
- Sauce Labs Backpack displayed `$29.99` on Product Details, Cart, and Checkout Overview.
- Backpack displayed changing random prices on the Inventory Page.
- Checkout Overview showed:
  - Item total: `$29.99`;
  - Tax: `$2.40`;
  - Total: `$32.39`.
- When all products were added, `Item total` intermittently displayed an unrounded floating-point value.
- One observed value was `$121.94999999999999`.
- `Tax` and `Total` remained formatted with two decimal places.
- The floating-point precision issue was not reproduced on every attempt.
- The first Inventory position displayed a dog-with-ball image.
- After sorting, the dog image moved to whichever product became first.
- Product Details displayed the correct image for the selected product.
- Product card alignment was inconsistent.
- Some product names, prices, and action buttons were shifted.
- At least one `Add to cart` button exceeded the expected card area.
- The cart icon was misplaced across Inventory, Product Details, Cart, Checkout, and Order Complete pages.
- The Sidebar Menu icon appeared skewed to the right.
- Sidebar Menu functionality remained available.
- Cart Page positioned `Checkout` separately at the top-right while `Continue Shopping` remained lower-left.
- Checkout Step One placed `Cancel` and `Continue` far apart near the lower page edges.
- Checkout Overview placed `Cancel` and `Finish` far apart near the lower page edges.
- Products could be added to the cart.
- The cart badge updated.
- Cart contents were preserved.
- Checkout completed successfully.
- Reset App State reproduced the shared stale-button defect tracked as `BUG-CART-003`.

#### Visual and Functional Results

| Area              | Action                   | Observed behavior                                          |
| ----------------- | ------------------------ | ---------------------------------------------------------- |
| Login             | Log in as `visual_user`  | Successful                                                 |
| Inventory         | View prices              | Random values displayed                                    |
| Inventory         | Reload or revisit        | Prices changed                                             |
| Inventory         | Apply sorting            | Sorting worked; prices changed                             |
| Inventory         | Validate currency format | Some values had inconsistent decimal formatting            |
| Product Details   | View price               | Static product price displayed                             |
| Cart              | View price               | Static product price displayed                             |
| Checkout Overview | View price               | Static product price displayed                             |
| Checkout Overview | Add all products         | Item total intermittently exposed floating-point precision |
| Inventory         | Observe first image      | Dog image displayed                                        |
| Inventory         | Sort products            | Dog image moved to the new first item                      |
| Product Details   | Validate image           | Correct product image displayed                            |
| Inventory         | Validate card layout     | Alignment was inconsistent                                 |
| Inventory         | Validate action controls | At least one control exceeded the expected card area       |
| Header            | Observe cart icon        | Misplaced                                                  |
| Header            | Observe menu icon        | Visually skewed                                            |
| Sidebar Menu      | Open menu                | Functional                                                 |
| Cart              | Validate action layout   | Primary controls were visually separated                   |
| Checkout Step One | Validate action layout   | Controls were positioned far apart                         |
| Checkout Overview | Validate action layout   | Controls were positioned far apart                         |
| Checkout          | Complete order           | Successful                                                 |
| Reset App State   | Clear cart               | Shared stale-button defect reproduced                      |

#### Findings

- Inventory prices are random and unstable.
- Inventory prices do not match Product Details, Cart, or Checkout.
- All six products are affected.
- Currency formatting can be inconsistent.
- Checkout Overview can intermittently expose floating-point precision.
- The dog image is attached to the first Inventory position.
- Product Details displays correct product images.
- Product-card alignment is inconsistent.
- The cart icon is misplaced across multiple pages.
- The Sidebar Menu icon is visually skewed.
- Cart and checkout controls are positioned inconsistently.
- Core shopping and checkout functionality remains available.
- Reset App State remains covered by `BUG-CART-003`.

#### Risk Assessment

- Users see misleading catalog prices.
- Displayed prices reduce trust in the purchasing flow.
- Financial totals may appear technically incorrect.
- Incorrect images can be associated with the wrong product.
- Misplaced and skewed controls reduce visual clarity.
- Dynamic values and layout shifts create unstable automation assertions.

#### Automation Recommendation

- Add focused tests for:
  - Inventory price stability;
  - Inventory price consistency with Product Details;
  - Inventory price consistency with Cart and Checkout;
  - currency-format validation;
  - monetary rounding with all products;
  - dog-image movement after sorting;
  - correct Product Details image;
  - cart-icon position;
  - Sidebar Menu icon appearance;
  - product-card boundaries and alignment.
- Use fixed viewports for visual regression.
- Keep broad layout review as exploratory coverage.
- Reuse `BUG-CART-003` for Reset App State.
