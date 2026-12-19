import { expect, test } from '@fixtures/ui.fixture';

test.describe('Shopping Cart @ui', () => {
  const backpack = 'Sauce Labs Backpack';
  const bikeLight = 'Sauce Labs Bike Light';

  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('@smoke adds items to cart and displays badge count', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.addProductToCart(bikeLight);

    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.title).toHaveText('Your Cart');
    expect(await cartPage.getCartItemNames()).toEqual([backpack, bikeLight]);
  });

  test('@regression removes item from cart and clears badge', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await cartPage.removeItem(backpack);

    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('@regression continue shopping returns to inventory with cart preserved', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.openCart();
    await cartPage.continueShoppingButton.click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
