import { LoadingComponent } from '@onix-work/components/layout/loading.component';
import { MainNavigationComponent } from '@onix-work/components/layout/main-navigation.component';
import { Page } from '@playwright/test';
import { AuthenticatedPage } from './authenticated.page';

export abstract class AuthorizedPage extends AuthenticatedPage {
  public readonly mainNavigation: MainNavigationComponent;

  private readonly loading: LoadingComponent;

  public constructor(page: Page) {
    super(page);

    this.mainNavigation = new MainNavigationComponent(
      page.locator(MainNavigationComponent.LOCATOR),
    );

    this.loading = new LoadingComponent(page.locator(LoadingComponent.LOCATOR));
  }

  public async waitForLoadingToFinish(): Promise<void> {
    await this.loading.waitUntilHidden();
  }
}
