import { LoadingOverlayComponent } from '@onix-admin/components/loading-overlay.component';
import { SidebarNavigationComponent } from '@onix-admin/components/sidebar-navigation.component';
import { Page } from '@playwright/test';
import { AuthenticatedPage } from './authenticated.page';

export abstract class AuthorizedPage extends AuthenticatedPage {
  protected readonly sidebarNavigation: SidebarNavigationComponent;

  public readonly loadingOverlay: LoadingOverlayComponent;

  public constructor(page: Page) {
    super(page);

    this.sidebarNavigation = new SidebarNavigationComponent(
      page.locator(SidebarNavigationComponent.LOCATOR),
    );

    this.loadingOverlay = new LoadingOverlayComponent(
      page.locator(LoadingOverlayComponent.LOCATOR),
    );
  }
}
