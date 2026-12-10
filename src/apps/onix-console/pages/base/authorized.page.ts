import { LoadingOverlayComponent } from '@onix-console/components/layout/loading-overlay.component';
import { MainNavigationComponent } from '@onix-console/components/layout/main-navigation.component';
import { Page } from '@playwright/test';
import { AuthenticatedPage } from './authenticated.page';

export abstract class AuthorizedPage extends AuthenticatedPage {
  public readonly mainNavigation: MainNavigationComponent;

  private readonly loadingOverlay: LoadingOverlayComponent;

  public constructor(page: Page) {
    super(page);

    this.mainNavigation = new MainNavigationComponent(
      page.locator(MainNavigationComponent.LOCATOR),
    );

    this.loadingOverlay = new LoadingOverlayComponent(
      page.locator(LoadingOverlayComponent.LOCATOR),
    );
  }

  public async waitForLoadingToFinish(): Promise<void> {
    await this.loadingOverlay.waitUntilHidden();
  }
}
