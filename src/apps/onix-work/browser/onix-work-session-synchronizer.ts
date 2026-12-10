import { HeaderComponent } from '@onix-work/components/layout/header.component';
import { LoadingComponent } from '@onix-work/components/layout/loading.component';
import { AppRoutes } from '@onix-work/routes/app-routes';
import type { Page } from '@playwright/test';
import { AuthRoutes } from '@shared/constants/auth-routes';

export class OnixWorkSessionSynchronizer {
  private static readonly SESSION_REFRESH_DETECTION_TIMEOUT_MS = 3_000;

  private readonly header: HeaderComponent;
  private readonly loading: LoadingComponent;

  public constructor(private readonly page: Page) {
    this.header = new HeaderComponent(page.locator(HeaderComponent.LOCATOR));

    this.loading = new LoadingComponent(page.locator(LoadingComponent.LOCATOR));
  }

  public async synchronize(): Promise<void> {
    await this.page.goto(AppRoutes.HOME);

    const applicationOrigin = new URL(this.page.url()).origin;

    await this.waitUntilApplicationReady();

    if (new URL(this.page.url()).pathname !== AppRoutes.HOME) {
      return;
    }

    if (await this.waitForSessionRefresh(applicationOrigin)) {
      await this.waitUntilApplicationReady();
    }
  }

  private async waitUntilApplicationReady(): Promise<void> {
    await this.loading.waitUntilHidden();
    await this.header.waitUntilLoaded();
  }

  private async waitForSessionRefresh(applicationOrigin: string): Promise<boolean> {
    try {
      await this.page.waitForURL(
        (url) => url.origin !== applicationOrigin || url.pathname === AuthRoutes.LOGIN,
        {
          timeout: OnixWorkSessionSynchronizer.SESSION_REFRESH_DETECTION_TIMEOUT_MS,
          waitUntil: 'domcontentloaded',
        },
      );
    } catch (error) {
      if (this.isTimeoutError(error)) {
        return false;
      }

      throw error;
    }

    await this.page.waitForURL(
      (url) => url.origin === applicationOrigin && url.pathname === AppRoutes.HOME,
    );

    await this.page.waitForLoadState('domcontentloaded');

    return true;
  }

  private isTimeoutError(error: unknown): boolean {
    return error instanceof Error && error.name === 'TimeoutError';
  }
}
