import { test, expect, type Dialog } from '@playwright/test';
import {
  addProduct,
  appUrl,
  enterCheckoutField,
  expectCheckoutValues,
  expectOrderConfirmation,
  expectProductDetails,
  getProductId,
  login,
  openCheckoutStepOne,
  readInventoryRoster,
  startDiagnostic,
  testData,
} from './saucedemo-test-helpers';

test('BUG-CHK2-001 @persona @known-issue - error_user should complete the order after Finish', async ({
  page,
}) => {
  const { phase, outcome } = startDiagnostic();
  await login(page, testData.credentials.errorUser, testData.credentials.password);
  await expect(page).toHaveURL(appUrl('/inventory.html'));

  await addProduct(page, 'sauce-labs-backpack');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await openCheckoutStepOne(page);

  // BUG-CHK1-003 may prevent this persona from reaching Overview with valid data.
  await enterCheckoutField(page, 'firstName', testData.checkout.firstName);
  await enterCheckoutField(page, 'lastName', testData.checkout.lastName);
  await enterCheckoutField(page, 'postalCode', testData.checkout.postalCode);
  await expectCheckoutValues(page);
  await page.getByTestId('continue').click();

  await expect(page).toHaveURL(appUrl('/checkout-step-two.html'));
  await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
  const item = page.getByTestId('inventory-item');
  await expect(item).toHaveCount(1);
  await expect(item.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  await expect(item.getByTestId('item-quantity')).toHaveText('1');

  const finish = page.getByTestId('finish');
  await expect(finish).toBeVisible();
  await expect(finish).toBeEnabled();

  phase('OBSERVATION');
  await finish.click();
  // A retained Overview cannot confirm BUG-CHK2-001 without an evidence-backed observation window.
  await expectOrderConfirmation(page);
  outcome('NOT_REPRODUCED');
});

test('BUG-INV-001 @persona @known-issue - problem_user should open the selected Product Details page', async ({
  page,
}) => {
  const { phase, outcome } = startDiagnostic();
  await login(page, testData.credentials.problemUser, testData.credentials.password);
  await expect(page).toHaveURL(appUrl('/inventory.html'));

  const backpackTitleLink = page.getByTestId('item-4-title-link');
  await expect(backpackTitleLink).toBeVisible();
  await expect(backpackTitleLink).toHaveText('Sauce Labs Backpack');
  expect(await getProductId(backpackTitleLink)).toBe('4');
  phase('OBSERVATION');
  await backpackTitleLink.click();

  const expectedNames: Record<string, string> = {
    '4': 'Sauce Labs Backpack',
    '5': 'Sauce Labs Fleece Jacket',
  };
  await expect(page).toHaveURL((url) => {
    const id = url.searchParams.get('id') ?? '';
    return Object.hasOwn(expectedNames, id) && url.href === appUrl('/inventory-item.html?id=' + id);
  });
  const id = new URL(page.url()).searchParams.get('id') ?? '';
  const productDetails = await expectProductDetails(page, id);
  const name = productDetails.getByTestId('inventory-item-name');
  await expect(name).toBeVisible();
  await expect(name).toHaveText(expectedNames[id]);

  outcome(id === '4' ? 'NOT_REPRODUCED' : 'REPRODUCED');
});

test('BUG-CHK1-001 @persona @known-issue - problem_user should accept Last Name and continue checkout', async ({
  page,
}) => {
  const { phase, outcome } = startDiagnostic();
  await login(page, testData.credentials.problemUser, testData.credentials.password);
  await expect(page).toHaveURL(appUrl('/inventory.html'));

  await addProduct(page, 'sauce-labs-backpack');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await openCheckoutStepOne(page);

  await enterCheckoutField(page, 'firstName', testData.checkout.firstName);
  await enterCheckoutField(page, 'postalCode', testData.checkout.postalCode);
  const lastName = page.getByTestId('lastName');
  await expect(lastName).toHaveValue('');
  await lastName.fill(testData.checkout.lastName);
  await lastName.blur();
  phase('OBSERVATION');
  const lastNameValue = await lastName.inputValue();
  const persisted = lastNameValue === testData.checkout.lastName;
  if (!persisted && lastNameValue !== '') {
    outcome('UNEXPECTED_BEHAVIOR');
    throw new Error('Last Name changed to an unrelated value after blur');
  }
  await expectCheckoutValues(page, { ...testData.checkout, lastName: lastNameValue });
  await page.getByTestId('continue').click();

  if (persisted) {
    await expect(page).toHaveURL(appUrl('/checkout-step-two.html'));
    const title = page.getByTestId('title');
    await expect(title).toBeVisible();
    await expect(title).toHaveText('Checkout: Overview');
    await expect(page.getByTestId('finish')).toBeVisible();
    await expect(page.getByTestId('error')).toHaveCount(0);
    outcome('NOT_REPRODUCED');
    return;
  }
  await expect(page).toHaveURL(appUrl('/checkout-step-one.html'));
  const error = page.getByTestId('error');
  await expect(error).toBeVisible();
  await expect(error).toHaveText('Error: Last Name is required');
  await expectCheckoutValues(page, { ...testData.checkout, lastName: '' });
  outcome('REPRODUCED');
});

test('BUG-INV-004 @persona @known-issue - error_user should sort products without an alert', async ({
  page,
}) => {
  const { phase, outcome } = startDiagnostic();
  await login(page, testData.credentials.errorUser, testData.credentials.password);
  await expect(page).toHaveURL(appUrl('/inventory.html'));

  const expectedNames = [
    'Test.allTheThings() T-Shirt (Red)',
    'Sauce Labs Onesie',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Bike Light',
    'Sauce Labs Backpack',
  ];
  const initialRoster = await readInventoryRoster(page);
  const initialNames = initialRoster.map(({ name }) => name);
  expect([...initialNames].sort()).toEqual([...expectedNames].sort());
  expect(initialNames).not.toEqual(expectedNames);
  const idsByName = new Map(initialRoster.map(({ id, name }) => [name, id]));
  const expectedRoster = expectedNames.map((name) => ({ id: idsByName.get(name), name }));
  const sortDropdown = page.getByTestId('product-sort-container');
  await expect(sortDropdown).toBeVisible();
  await expect(sortDropdown).not.toHaveValue('za');

  const expectedAlert = 'Sorting is broken! This error has been reported to Backtrace.';
  const dialogs: Array<{ type: string; expected: boolean }> = [];
  const handling: Array<Promise<PromiseSettledResult<void>>> = [];
  const onDialog = (dialog: Dialog) => {
    const type = dialog.type();
    const expected = type === 'alert' && dialog.message() === expectedAlert;
    dialogs.push({ type, expected });
    // Cancel unexpected prompts and confirms. Record every handler result immediately.
    const action = expected ? dialog.accept() : dialog.dismiss();
    handling.push(
      action.then<PromiseSettledResult<void>, PromiseSettledResult<void>>(
        () => ({ status: 'fulfilled', value: undefined }),
        (reason: unknown) => ({ status: 'rejected', reason }),
      ),
    );
  };
  phase('OBSERVATION');
  page.on('dialog', onDialog);
  let observedRoster: typeof initialRoster | undefined;
  let sortValue: string | undefined;
  const handlingFailures: unknown[] = [];
  try {
    await sortDropdown.selectOption('za');
    if (!dialogs.some(({ expected }) => !expected) && dialogs.length <= 1) {
      sortValue = await sortDropdown.inputValue();
      observedRoster = await readInventoryRoster(page);
    } else {
      throw new Error('Unexpected sorting dialog sequence');
    }
  } finally {
    // Close event collection before draining all handlers registered within it.
    page.off('dialog', onDialog);
    const settled = await Promise.all(handling);
    for (const result of settled) {
      if (result.status === 'rejected') handlingFailures.push(result.reason);
    }
    if (dialogs.length > 1 || dialogs.some(({ expected }) => !expected)) {
      outcome('UNEXPECTED_BEHAVIOR');
    }
    test.info().annotations.push({
      type: 'diagnostic-sort-dialogs',
      description: JSON.stringify({ dialogs, handlerFailures: handlingFailures.length }),
    });
  }

  if (handlingFailures.length) {
    throw new AggregateError(handlingFailures, 'Sorting dialog handling failed');
  }
  expect(dialogs.filter(({ expected }) => !expected)).toHaveLength(0);
  expect(dialogs.length).toBeLessThanOrEqual(1);

  const observedOrder = JSON.stringify(observedRoster);
  const sawAlert = dialogs.length === 1;
  const unchanged = observedOrder === JSON.stringify(initialRoster);
  const sorted = sortValue === 'za' && observedOrder === JSON.stringify(expectedRoster);
  let observation = 'ambiguous alert, selection or roster state';
  if (sawAlert && unchanged) observation = 'documented alert and initial roster';
  if (!sawAlert && sorted) observation = 'Z to A roster and no dialog observed';
  // This action and snapshot bound event collection only. Neither proves Sort has settled.
  throw new Error(`Sorting observation incomplete (cause UNKNOWN): ${observation}`);
});

test('BUG-INV-006 @persona @known-issue - visual_user should display the same price on Inventory and Product Details', async ({
  page,
}) => {
  const { phase, outcome } = startDiagnostic();
  await login(page, testData.credentials.visualUser, testData.credentials.password);
  await expect(page).toHaveURL(appUrl('/inventory.html'));

  const link = page.getByTestId('item-4-title-link');
  const backpackCard = page.getByTestId('inventory-item').filter({ has: link });
  await expect(backpackCard).toHaveCount(1);
  await expect(link).toBeVisible();
  await expect(link).toHaveText('Sauce Labs Backpack');
  const id = await getProductId(link);
  expect(id).toBe('4');

  const inventoryPrice = backpackCard.getByTestId('inventory-item-price');
  await expect(inventoryPrice).toBeVisible();
  const inventoryText = (await inventoryPrice.innerText()).trim();
  const cents = (text: string) => {
    const match = /^\$(\d+)\.(\d{2})$/.exec(text);
    expect(match).not.toBeNull();
    const value = Number(match![1]) * 100 + Number(match![2]);
    expect(Number.isSafeInteger(value)).toBe(true);
    expect(value).toBeGreaterThan(0);
    return value;
  };

  phase('OBSERVATION');
  const inventoryCents = cents(inventoryText);
  await link.click();
  const details = await expectProductDetails(page, id);
  await expect(details.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  const detailsPrice = details.getByTestId('inventory-item-price');
  await expect(detailsPrice).toBeVisible();
  const detailsCents = cents((await detailsPrice.innerText()).trim());

  outcome(inventoryCents === detailsCents ? 'NOT_REPRODUCED' : 'REPRODUCED');
});

test('BUG-INV-007 @persona @known-issue - visual_user should preserve product image mapping after sorting', async ({
  page,
}) => {
  test.info().annotations.push({
    type: 'diagnostic-limitation',
    description: 'LEGACY_UNCLASSIFIED: image identity, mapping and complete reorder are unverified',
  });
  await login(page, testData.credentials.visualUser, testData.credentials.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);

  const sortDropdown = page.getByTestId('product-sort-container');

  const captureFirstProductImageMapping = async () => {
    const firstProduct = page.getByTestId('inventory-item').first();
    const productName = (await firstProduct.getByTestId('inventory-item-name').innerText()).trim();
    const inventoryImageSource = await firstProduct
      .locator('[data-test$="-img"]')
      .getAttribute('src');

    await firstProduct.getByTestId('inventory-item-name').click();

    const detailsImageSource = await page
      .locator('[data-test^="item-"][data-test$="-img"]')
      .getAttribute('src');

    await page.getByTestId('back-to-products').click();

    return { productName, inventoryImageSource, detailsImageSource };
  };

  await sortDropdown.selectOption('az');

  const firstProductBeforeSorting = await captureFirstProductImageMapping();

  await sortDropdown.selectOption('za');

  const firstProductAfterSorting = await captureFirstProductImageMapping();

  test.fail(
    true,
    'Legacy BUG-INV-007 comparison pending verified image references and roster evidence',
  );

  expect(firstProductAfterSorting.productName).not.toBe(firstProductBeforeSorting.productName);
  expect(firstProductBeforeSorting.inventoryImageSource).not.toBeNull();
  expect(firstProductBeforeSorting.detailsImageSource).not.toBeNull();
  expect(firstProductAfterSorting.inventoryImageSource).not.toBeNull();
  expect(firstProductAfterSorting.detailsImageSource).not.toBeNull();
  expect(firstProductBeforeSorting.inventoryImageSource).toBe(
    firstProductBeforeSorting.detailsImageSource,
  );
  expect(firstProductAfterSorting.inventoryImageSource).toBe(
    firstProductAfterSorting.detailsImageSource,
  );
});
