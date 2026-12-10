import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { StoredAuthenticationService } from '@framework/ui/auth/stored-authentication.service';
import {
  OnixShopPostLoginHandler,
  SHOP_SIGNED_OUT,
} from '@onix-shop/flows/authentication/onix-shop-post-login.handler';
import { openShop } from '@onix-shop/helpers/shop-navigation';
import { Browser } from '@playwright/test';
import { LoginFlow } from '@shared/flows/auth/login.flow';
import { TestAccount } from '@shared/models/auth/test-account';
import { LoginPage } from '@shared/pages/auth/login.page';

export class OnixShopStoredAuthentication {
  private constructor() {}

  public static async ensureValidState(
    browser: Browser,
    account: TestAccount,
    storageStatePath: string,
  ): Promise<void> {
    await StoredAuthenticationService.ensureValidState(browser, storageStatePath, {
      baseUrl: runtimeConfig.getApplicationBaseUrl(Application.ONIX_SHOP),

      prepareLogin: async (page) => {
        const shopPage = await openShop(page);
        await shopPage.productList.navigateToLoginPage();
      },

      prepareValidation: async (page) => {
        await openShop(page);
      },

      login: async (page) => {
        const postLoginHandler = new OnixShopPostLoginHandler(page);
        const loginFlow = new LoginFlow(page, postLoginHandler);

        await loginFlow.login(account.email, account.password, {
          openLoginPage: false,
        });
      },

      isStorageStateValid: async (page) => {
        if (new LoginPage(page).isCurrentPage()) {
          return false;
        }

        const sessionState = await new OnixShopPostLoginHandler(page).waitForSessionState();

        return sessionState !== SHOP_SIGNED_OUT;
      },
    });
  }
}
