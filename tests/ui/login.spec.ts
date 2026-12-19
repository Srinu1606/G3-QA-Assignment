import { env } from '@config/env';
import { expect, test } from '@fixtures/ui.fixture';

test.describe('Authentication @ui', () => {
  test('@smoke standard user can log in and reach inventory', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.goto();
    await loginPage.login(env.credentials.standardUser, env.credentials.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('@smoke locked_out_user sees locked out error message', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(env.credentials.lockedUser, env.credentials.password);

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText('Sorry, this user has been locked out.');
  });

  test('@regression invalid password shows authentication error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(env.credentials.standardUser, 'wrong_password');

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText('Username and password do not match any user in this service');
  });
});
