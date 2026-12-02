import { expect, test, type Locator, type Page } from '@playwright/test';

export const testData = {
  credentials: {
    standardUser: 'standard_user',
    problemUser: 'problem_user',
    performanceGlitchUser: 'performance_glitch_user',
    errorUser: 'error_user',
    visualUser: 'visual_user',
    password: 'secret_sauce',
  },
  checkout: {
    firstName: 'Katia',
    lastName: 'Tester',
    postalCode: '12345',
  },
} as const;

export function appUrl(path: string) {
  return new URL(path, 'https://www.saucedemo.com').href;
}

type DiagnosticOutcome =
  | 'REPRODUCED'
  | 'NOT_REPRODUCED'
  | 'SETUP_OR_INFRA_ERROR'
  | 'UNEXPECTED_BEHAVIOR';

export function startDiagnostic() {
  const phaseAnnotation = { type: 'diagnostic-phase', description: 'PREREQUISITES' };
  const outcomeAnnotation = {
    type: 'diagnostic-outcome',
    description: 'UNCLASSIFIED (cause UNKNOWN)',
  };
  test.info().annotations.push(phaseAnnotation, outcomeAnnotation);

  return {
    phase(phase: 'PREREQUISITES' | 'OBSERVATION') {
      phaseAnnotation.description = phase;
    },
    outcome(outcome: DiagnosticOutcome) {
      outcomeAnnotation.description = outcome;
    },
  };
}

export async function login(
  page: Page,
  username: string = testData.credentials.standardUser,
  password: string = testData.credentials.password,
) {
  await page.goto('/');
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

export async function loginAsStandardUser(page: Page) {
  await login(page);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByTestId('inventory-item').first()).toBeVisible();
}

export function getVisibleProductItem(page: Page): Locator {
  return page.getByTestId('inventory-item').filter({ visible: true });
}

export async function getProductId(titleLink: Locator) {
  const testId = await titleLink.getAttribute('data-test');
  const match = /^item-(\d+)-title-link$/.exec(testId ?? '');

  if (!match) {
    throw new Error('Inventory product link has no numeric product ID');
  }

  return match[1];
}

export async function readInventoryRoster(page: Page) {
  const list = page.getByTestId('inventory-list');
  await expect(list).toBeVisible();

  const rows = await list.getByTestId('inventory-item').evaluateAll((cards) =>
    cards.map((card) => {
      const links = card.querySelectorAll('[data-test$="-title-link"]');
      const names = card.querySelectorAll('[data-test="inventory-item-name"]');
      return {
        id:
          links.length === 1
            ? /^item-(\d+)-title-link$/.exec(links[0].getAttribute('data-test') ?? '')?.[1]
            : undefined,
        name: names.length === 1 ? names[0].textContent?.trim() : undefined,
      };
    }),
  );

  expect(rows.length).toBeGreaterThan(0);
  expect(new Set(rows.map(({ id }) => id)).size).toBe(rows.length);
  return rows.map(({ id, name }) => {
    if (!id || !name) {
      throw new Error('Inventory card lacks a unique numeric product link or a nonempty name');
    }
    return { id, name };
  });
}

export async function expectProductDetails(page: Page, id: string) {
  await expect(page).toHaveURL(appUrl('/inventory-item.html?id=' + id));
  await expect(page.getByTestId('back-to-products')).toBeVisible();

  const productDetails = getVisibleProductItem(page);
  await expect(productDetails).toHaveCount(1);

  return productDetails;
}

export async function expectCheckoutStepOneForm(page: Page) {
  await expect(page).toHaveURL(appUrl('/checkout-step-one.html'));

  const title = page.getByTestId('title');
  await expect(title).toBeVisible();
  await expect(title).toHaveText('Checkout: Your Information');
  const form = page.getByTestId('checkout-info-container');
  await expect(form).toBeVisible();

  for (const field of ['firstName', 'lastName', 'postalCode']) {
    const input = form.getByTestId(field);
    await expect(input).toBeVisible();
    await expect(input).toBeEditable();
  }
}

export async function expectCheckoutStepOne(page: Page) {
  await expectCheckoutStepOneForm(page);
  await expect(page.getByTestId('continue')).toBeVisible();
  await expect(page.getByTestId('continue')).toBeEnabled();
}

export async function expectCheckoutValues(
  page: Page,
  values: Record<keyof typeof testData.checkout, string> = testData.checkout,
) {
  for (const [field, value] of Object.entries(values)) {
    await expect(page.getByTestId(field)).toHaveValue(value);
  }
}

export async function expectOrderConfirmation(page: Page) {
  await expect(page).toHaveURL(appUrl('/checkout-complete.html'));
  await expect(page.getByTestId('title')).toBeVisible();
  await expect(page.getByTestId('title')).toHaveText('Checkout: Complete!');
  await expect(page.getByTestId('complete-header')).toBeVisible();
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
}

export async function enterCheckoutField(
  page: Page,
  field: 'firstName' | 'lastName' | 'postalCode',
  value: string,
) {
  const input = page.getByTestId(field);

  await input.fill(value);
  await input.blur();
  await expect(input).toHaveValue(value);
}

export async function addProduct(page: Page, productSlug: string) {
  await page.getByTestId(`add-to-cart-${productSlug}`).click();
}

export async function openCart(page: Page) {
  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/\/cart\.html$/);
}

export async function openCheckoutStepOne(page: Page) {
  await openCart(page);
  await page.getByTestId('checkout').click();
  await expectCheckoutStepOne(page);
}

export async function openCheckoutStepOneWithBackpack(page: Page) {
  await loginAsStandardUser(page);
  await addProduct(page, 'sauce-labs-backpack');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await openCheckoutStepOne(page);
}

export async function openCheckoutOverview(page: Page) {
  await openCheckoutStepOneWithBackpack(page);
  await enterCheckoutField(page, 'firstName', testData.checkout.firstName);
  await enterCheckoutField(page, 'lastName', testData.checkout.lastName);
  await enterCheckoutField(page, 'postalCode', testData.checkout.postalCode);
  await expectCheckoutValues(page);
  await page.getByTestId('continue').click();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
}
