import { expect, test as setup } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { AUTH_STATE_PATH } from '../playwright.config';
import { env } from '@config/env';
import { LoginPage } from '@pages/login.page';

setup('authenticate as standard_user', async ({ page }) => {
  fs.mkdirSync(path.dirname(AUTH_STATE_PATH), { recursive: true });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(env.credentials.standardUser, env.credentials.password);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await page.context().storageState({ path: AUTH_STATE_PATH });
});
