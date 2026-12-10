import { BaseContext } from '@framework/core/base.context';
import { expect } from '@playwright/test';

export abstract class BasePage extends BaseContext {
  protected readonly path?: string;

  public isCurrentPage(): boolean {
    if (!this.path) {
      throw new Error(
        `[BasePage] Validation Error: '${this.constructor.name}' has no defined 'path'.`,
      );
    }

    return new URL(this.currentUrl).pathname === this.path;
  }

  public async verifyIsCurrentPage(): Promise<void> {
    if (!this.path) {
      throw new Error(
        `[BasePage] Assertion Error: Cannot verify URL because '${this.constructor.name}' has no defined 'path'.`,
      );
    }

    await expect
      .poll(() => new URL(this.currentUrl).pathname, {
        message: `Expected current page path to be '${this.path}'.`,
      })
      .toBe(this.path);
  }

  protected async navigateTo(targetPath?: string): Promise<void> {
    const destination = targetPath ?? this.path;

    if (!destination) {
      throw new Error(
        `[BasePage] Navigation Error: No URL path provided for '${this.constructor.name}'.`,
      );
    }

    await this.page.goto(destination, {
      waitUntil: 'domcontentloaded',
    });
  }
}
