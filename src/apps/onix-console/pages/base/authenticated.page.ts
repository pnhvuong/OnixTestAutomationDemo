import { BasePage } from '@framework/ui/pages/base.page';
import { HeaderComponent } from '@onix-console/components/layout/header.component';
import { Page } from '@playwright/test';

export abstract class AuthenticatedPage extends BasePage {
  public readonly header: HeaderComponent;

  public constructor(page: Page) {
    super(page);

    this.header = new HeaderComponent(page.locator(HeaderComponent.LOCATOR));
  }
}
