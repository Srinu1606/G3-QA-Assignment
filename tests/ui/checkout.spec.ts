import { INVALID_CHECKOUT_CASES, VALID_CHECKOUT_CUSTOMER } from '@data/checkout.data';
import { expect, test } from '@fixtures/ui.fixture';

test.describe('Checkout Flow & Validation @ui', () => {
  const product = 'Sauce Labs Backpack';

  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProductToCart(product);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
  });

  test('@smoke completes full checkout and verifies order totals', async ({
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await checkoutInfoPage.fillCustomerInfo(
      VALID_CHECKOUT_CUSTOMER.firstName,
      VALID_CHECKOUT_CUSTOMER.lastName,
      VALID_CHECKOUT_CUSTOMER.postalCode,
    );
    await checkoutInfoPage.continue();

    await expect(checkoutOverviewPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutOverviewPage.cartItems).toHaveCount(1);

    const { subtotal, tax, total } = await checkoutOverviewPage.getSummaryAmounts();
    expect(subtotal).toBeCloseTo(29.99, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutOverviewPage.finishOrder();

    await expect(checkoutCompletePage.title).toHaveText('Checkout: Complete!');
    await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');
  });

  for (const dataCase of INVALID_CHECKOUT_CASES) {
    test(`@regression validates checkout form when ${dataCase.caseName}`, async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCustomerInfo(dataCase.firstName, dataCase.lastName, dataCase.postalCode);
      await checkoutInfoPage.continue();

      await expect(checkoutInfoPage.errorBanner).toBeVisible();
      await expect(checkoutInfoPage.errorBanner).toHaveText(dataCase.expectedError!);
    });
  }
});
