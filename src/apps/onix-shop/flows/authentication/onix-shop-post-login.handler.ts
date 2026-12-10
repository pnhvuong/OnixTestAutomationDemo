import { WaitUtil } from '@framework/utils/wait.util';
import { ShopPage } from '@onix-shop/pages/shop.page';
import { Page } from '@playwright/test';
import { PostLoginHandler } from '@shared/flows/auth/post-login-handler';
import { ApplicationAccessResult } from '@shared/models/auth/application-access-result';

export const SHOP_SIGNED_OUT = 'SIGNED_OUT';

export type OnixShopSessionState = ApplicationAccessResult | typeof SHOP_SIGNED_OUT;

export class OnixShopPostLoginHandler implements PostLoginHandler {
  private readonly shopPage: ShopPage;

  public constructor(page: Page) {
    this.shopPage = new ShopPage(page);
  }

  public async handle(): Promise<ApplicationAccessResult> {
    const state = await this.waitForSessionState();

    if (state === SHOP_SIGNED_OUT) {
      throw new Error('Onix Shop still shows the guest sign-in panel after login.');
    }

    return state;
  }

  public async waitForSessionState(): Promise<OnixShopSessionState> {
    return await WaitUtil.waitForResult(() => this.getSessionState(), {
      timeout: 30_000,
      message: 'Expected Onix Shop ordering menus, ordering-unavailable panel, or sign-in panel',
    });
  }

  private async getSessionState(): Promise<OnixShopSessionState | null> {
    if (await this.shopPage.navigation.hasOrderingMenus()) {
      return ApplicationAccessResult.ACCESS_GRANTED;
    }

    if (await this.shopPage.productList.isOrderingUnavailable()) {
      return ApplicationAccessResult.ACCESS_DENIED;
    }

    if (await this.shopPage.productList.isSignInAvailable()) {
      return SHOP_SIGNED_OUT;
    }

    return null;
  }
}
