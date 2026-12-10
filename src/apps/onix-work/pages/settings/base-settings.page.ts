import { SettingsNavigationComponent } from '@onix-work/components/settings/settings-navigation.component';
import { AppRoutes } from '@onix-work/routes/app-routes';
import { AuthorizedPage } from '../base/authorized.page';

export abstract class BaseSettingsPage extends AuthorizedPage {
  protected override readonly path = AppRoutes.SETTINGS;

  protected get settingsNavigation(): SettingsNavigationComponent {
    return new SettingsNavigationComponent(this.page.locator(SettingsNavigationComponent.LOCATOR));
  }

  public async open(): Promise<void> {
    await super.navigateTo(this.path);
    await this.waitForLoadingToFinish();

    await this.mainNavigation.waitUntilLoaded();
    await this.settingsNavigation.waitUntilLoaded();
  }
}
