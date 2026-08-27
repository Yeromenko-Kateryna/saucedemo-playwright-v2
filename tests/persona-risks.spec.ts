import { test, expect } from '@playwright/test';
import { addProduct, login, openCheckoutStepOne, testData } from './saucedemo-test-helpers';

test('BUG-CHK2-001 @persona @known-issue - error_user should complete the order after Finish', async ({
  page,
}) => {
  await login(page, testData.credentials.errorUser, testData.credentials.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);

  await addProduct(page, 'sauce-labs-backpack');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await openCheckoutStepOne(page);

  await page.getByTestId('firstName').fill(testData.checkout.firstName);
  await page.getByTestId('postalCode').fill(testData.checkout.postalCode);
  await page.getByTestId('continue').click();

  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
  await expect(page.getByTestId('finish')).toBeVisible();
  await page.getByTestId('finish').click();

  test.fail(true, 'BUG-CHK2-001: Finish does not complete the order for error_user');
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
});

test('BUG-INV-001 @persona @known-issue - problem_user should open the selected Product Details page', async ({
  page,
}) => {
  await login(page, testData.credentials.problemUser, testData.credentials.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);

  const backpackTitleLink = page.getByTestId('item-4-title-link');
  await expect(backpackTitleLink).toBeVisible();
  await expect(backpackTitleLink).toHaveText('Sauce Labs Backpack');
  await backpackTitleLink.click();

  await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
  await expect(page.getByTestId('inventory-item-name')).toBeVisible();

  test.fail(true, 'BUG-INV-001: problem_user opens a different Product Details page');
  await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
});

test('BUG-CHK1-001 @persona @known-issue - problem_user should accept Last Name and continue checkout', async ({
  page,
}) => {
  await login(page, testData.credentials.problemUser, testData.credentials.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);

  await addProduct(page, 'sauce-labs-backpack');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await openCheckoutStepOne(page);

  await page.getByTestId('firstName').fill(testData.checkout.firstName);
  await page.getByTestId('postalCode').fill(testData.checkout.postalCode);

  await expect(page.getByTestId('firstName')).toHaveValue(testData.checkout.firstName);
  await expect(page.getByTestId('postalCode')).toHaveValue(testData.checkout.postalCode);

  const lastName = page.getByTestId('lastName');
  await expect(lastName).toBeVisible();
  await expect(lastName).toHaveValue('');
  await lastName.fill(testData.checkout.lastName);
  const lastNameValue = await lastName.inputValue();

  test.fail(true, 'BUG-CHK1-001: problem_user cannot enter Last Name');
  expect(lastNameValue).toBe(testData.checkout.lastName);
});

test('BUG-INV-004 @persona @known-issue - error_user should sort products without an alert', async ({
  page,
}) => {
  await login(page, testData.credentials.errorUser, testData.credentials.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);

  const productNames = page.getByTestId('inventory-item-name');
  const initialOrder = await productNames.allTextContents();
  const sortDropdown = page.getByTestId('product-sort-container');
  await expect(sortDropdown).toBeVisible();

  let dialogMessage: string | undefined;

  page.once('dialog', async (dialog) => {
    dialogMessage = dialog.message();
    await dialog.accept();
  });

  await sortDropdown.selectOption('za');
  await expect(productNames).toHaveCount(6);
  const sortedOrder = await productNames.allTextContents();

  test.fail(
    true,
    'BUG-INV-004: sorting displays an alert and does not change product order for error_user',
  );
  expect(dialogMessage).toBeUndefined();

  expect(sortedOrder).toEqual([
    'Test.allTheThings() T-Shirt (Red)',
    'Sauce Labs Onesie',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Bike Light',
    'Sauce Labs Backpack',
  ]);

  expect(sortedOrder).not.toEqual(initialOrder);
});

test('BUG-INV-006 @persona @known-issue - visual_user should display the same price on Inventory and Product Details', async ({
  page,
}) => {
  await login(page, testData.credentials.visualUser, testData.credentials.password);
  await expect(page).toHaveURL(/\/inventory\.html$/);

  const backpackCard = page
    .getByTestId('inventory-item')
    .filter({ hasText: 'Sauce Labs Backpack' });

  const inventoryPrice = (
    await backpackCard.getByTestId('inventory-item-price').innerText()
  ).trim();

  await expect(backpackCard).toHaveCount(1);
  expect(inventoryPrice).not.toBe('');

  await backpackCard.getByTestId('inventory-item-name').click();

  await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');

  const detailsPrice = (await page.getByTestId('inventory-item-price').innerText()).trim();

  test.fail(
    true,
    'BUG-INV-006: Inventory price is random and does not match Product Details for visual_user',
  );

  expect(inventoryPrice).toBe(detailsPrice);
});

test('BUG-INV-007 @persona @known-issue - visual_user should preserve product image mapping after sorting', async ({
  page,
}) => {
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
    'BUG-INV-007: the dog image remains attached to the first Inventory position after sorting',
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
