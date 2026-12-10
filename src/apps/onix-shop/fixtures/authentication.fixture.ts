import { test as base } from '@shared/fixtures/account.fixture';

import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';

import { AuthStatePathResolver } from '@framework/ui/auth/auth-state-path-resolver';
import { OnixShopStoredAuthentication } from '@onix-shop/authentication/onix-shop-stored-authentication';
import { Browser } from '@playwright/test';
import { AUTH_TIMEOUTS } from '@shared/auth/auth-timeout';
import { TestAccount } from '@shared/models/auth/test-account';

type OnixShopAuthenticationWorkerFixtures = {
  adminShopAuthState: string;
  userShopAuthState: string;
};

const authenticationFixtureTimeoutMs = AUTH_TIMEOUTS.LOGIN_BASE + runtimeConfig.rateLimitCooldownMs;

export const test = base.extend<{}, OnixShopAuthenticationWorkerFixtures>({
  adminShopAuthState: [
    async ({ browser, adminAccount }, use) => {
      await use(await ensureShopStorageState(browser, adminAccount));
    },
    { scope: 'worker', timeout: authenticationFixtureTimeoutMs },
  ],

  userShopAuthState: [
    async ({ browser, userAccount }, use) => {
      await use(await ensureShopStorageState(browser, userAccount));
    },
    { scope: 'worker', timeout: authenticationFixtureTimeoutMs },
  ],
});

async function ensureShopStorageState(browser: Browser, account: TestAccount): Promise<string> {
  const storageStatePath = AuthStatePathResolver.resolve(
    runtimeConfig.environment,
    Application.ONIX_SHOP,
    account.id,
  );

  await OnixShopStoredAuthentication.ensureValidState(browser, account, storageStatePath);

  return storageStatePath;
}
