import { BasePage } from '@framework/ui/pages/base.page';
import { FooterComponent } from '@onix-shop/components/footer.component';
import { LoadingOverlayComponent } from '@onix-shop/components/loading-overlay.component';
import { NavigationComponent } from '@onix-shop/components/navigation.component';
import { Page } from '@playwright/test';

export class BaseOnixShopPage extends BasePage {
  public readonly navigation: NavigationComponent;
  public readonly footer: FooterComponent;
  public readonly loadingOverlay: LoadingOverlayComponent;

  constructor(page: Page) {
    super(page);

    this.navigation = new NavigationComponent(page.locator(NavigationComponent.LOCATOR));

    this.footer = new FooterComponent(page.locator(FooterComponent.LOCATOR));

    this.loadingOverlay = new LoadingOverlayComponent(
      page.locator(LoadingOverlayComponent.LOCATOR),
    );
  }
}
