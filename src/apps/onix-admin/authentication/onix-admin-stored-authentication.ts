import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { StoredAuthenticationService } from '@framework/ui/auth/stored-authentication.service';
import { OnixAdminPostLoginHandler } from '@onix-admin/flows/authentication/onix-admin-post-login.handler';
import { Browser } from '@playwright/test';
import { LoginFlow } from '@shared/flows/auth/login.flow';
import { ApplicationAccessResult } from '@shared/models/auth/application-access-result';
import { TestAccount } from '@shared/models/auth/test-account';
import { LoginPage } from '@shared/pages/auth/login.page';

export class OnixAdminStoredAuthentication {
  private constructor() {}

  public static async ensureValidState(
    browser: Browser,
    account: TestAccount,
    storageStatePath: string,
  ): Promise<void> {
    await StoredAuthenticationService.ensureValidState(browser, storageStatePath, {
      baseUrl: runtimeConfig.getApplicationBaseUrl(Application.ONIX_ADMIN),

      login: async (page) => {
        const postLoginHandler = new OnixAdminPostLoginHandler(page);
        const loginFlow = new LoginFlow(page, postLoginHandler);

        const accessResult = await loginFlow.login(account.email, account.password);

        const acceptedResults = [
          ApplicationAccessResult.ACCESS_GRANTED,
          ApplicationAccessResult.ACCESS_DENIED,
        ];

        if (!acceptedResults.includes(accessResult)) {
          throw new Error(
            `[StoredAuthentication] Unexpected access result '${accessResult}' ` +
              `for account '${account.id}' Onix Admin.`,
          );
        }
      },

      isStorageStateValid: async (page) => {
        const loginPage = new LoginPage(page);

        if (loginPage.isCurrentPage()) {
          return false;
        }

        const postLoginHandler = new OnixAdminPostLoginHandler(page);
        const accessResult = await postLoginHandler.handle();

        return (
          accessResult === ApplicationAccessResult.ACCESS_GRANTED ||
          accessResult === ApplicationAccessResult.ACCESS_DENIED
        );
      },
    });
  }
}
