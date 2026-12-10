import { expect, Locator } from '@playwright/test';

export abstract class BaseComponent {
  constructor(protected readonly component: Locator) {}

  public async isDisplayed(): Promise<boolean> {
    return await this.component.isVisible();
  }

  public async waitUntilDisplayed(): Promise<void> {
    await expect(this.component).toBeVisible();
  }

  public async waitUntilHidden(): Promise<void> {
    await expect(this.component).toBeHidden();
  }

  protected async clickWhenVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    await locator.click();
  }

  protected async hasCssClass(locator: Locator, className: string): Promise<boolean> {
    const classAttribute = await locator.getAttribute('class');
    return classAttribute?.split(/\s+/).includes(className) ?? false;
  }

  protected async waitUntilActive(): Promise<void> {
    await expect(this.component).toHaveClass(/\bactive\b/);
  }
}
