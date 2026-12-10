import type { Page } from '@playwright/test';

export abstract class BaseContext {
  constructor(public readonly page: Page) {}

  protected get currentUrl(): string {
    return this.page.url();
  }
}
