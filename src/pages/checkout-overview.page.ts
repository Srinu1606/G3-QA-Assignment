import { Locator, Page } from '@playwright/test';

/**
 * Page Object for Checkout Step Two (order overview & pricing summary).
 */
export class CheckoutOverviewPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly itemTotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.itemTotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  private parseAmount(text: string): number {
    const match = text.match(/\$([\d.]+)/);
    return match ? Number(match[1]) : NaN;
  }

  async getSummaryAmounts(): Promise<{ subtotal: number; tax: number; total: number }> {
    const [subText, taxText, totalText] = await Promise.all([
      this.itemTotalLabel.innerText(),
      this.taxLabel.innerText(),
      this.totalLabel.innerText(),
    ]);
    return {
      subtotal: this.parseAmount(subText),
      tax: this.parseAmount(taxText),
      total: this.parseAmount(totalText),
    };
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
