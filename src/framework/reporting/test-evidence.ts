import type { Locator, Page, TestInfo } from '@playwright/test';

type PageEvidenceOptions = {
  attachUrl?: boolean;
  fullPage?: boolean;
};

export class TestEvidence {
  private constructor() {}

  public static async capturePage(
    page: Page,
    testInfo: TestInfo,
    name: string,
    options: PageEvidenceOptions = {},
  ): Promise<void> {
    const { attachUrl = false, fullPage = false } = options;
    const screenshot = await page.screenshot({ fullPage });

    await testInfo.attach(name, {
      body: screenshot,
      contentType: 'image/png',
    });

    if (attachUrl) {
      await this.attachUrl(page, testInfo, `${name} - URL`);
    }
  }

  public static async captureLocator(
    locator: Locator,
    testInfo: TestInfo,
    name: string,
  ): Promise<void> {
    const screenshot = await locator.screenshot();

    await testInfo.attach(name, {
      body: screenshot,
      contentType: 'image/png',
    });
  }

  private static async attachUrl(page: Page, testInfo: TestInfo, name: string): Promise<void> {
    await testInfo.attach(name, {
      body: page.url(),
      contentType: 'text/plain',
    });
  }
}
