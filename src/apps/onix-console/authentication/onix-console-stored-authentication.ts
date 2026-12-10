import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { StoredAuthenticationService } from '@framework/ui/auth/stored-authentication.service';
import { MainNavigationComponent } from '@onix-console/components/layout/main-navigation.component';
import { LoginFlow } from '@onix-console/flows/login.flows';
import { Browser } from '@playwright/test';
import { OnixConsoleAccount } from './onix-console-account-loader';

export class OnixConsoleStoredAuthentication {
  private constructor() {}

  public static async ensureValidState(
    browser: Browser,
    account: OnixConsoleAccount,
    storageStatePath: string,
  ): Promise<void> {
    await StoredAuthenticationService.ensureValidState(browser, storageStatePath, {
      baseUrl: runtimeConfig.getApplicationBaseUrl(Application.ONIX_CONSOLE),
      login: async (page) => {
        const loginFlow = new LoginFlow(page);
        await loginFlow.login(account.email, account.password);
      },

      isStorageStateValid: async (page) => {
        const navigation = new MainNavigationComponent(
          page.locator(MainNavigationComponent.LOCATOR),
        );

        await navigation.waitUntilDisplayed();

        return true;
      },
    });
  }
}
