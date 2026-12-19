import { expect, test } from '@fixtures/ui.fixture';

test.describe('Inventory & Sorting @ui', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('@smoke displays product catalog with 6 items', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('@regression sorts products alphabetically A-Z and Z-A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');
    const namesAZ = await inventoryPage.getAllItemNames();
    const expectedAZ = [...namesAZ].sort((a, b) => a.localeCompare(b));
    expect(namesAZ).toEqual(expectedAZ);

    await inventoryPage.sortBy('za');
    const namesZA = await inventoryPage.getAllItemNames();
    const expectedZA = [...namesZA].sort((a, b) => b.localeCompare(a));
    expect(namesZA).toEqual(expectedZA);
  });

  test('@regression sorts products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getAllItemPrices();
    const expected = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(expected);
  });

  test('@regression sorts products by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.getAllItemPrices();
    const expected = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(expected);
  });
});
