import { Browser } from '@playwright/test';
import { test as base } from '@shared/fixtures/account.fixture';

import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';

import { AuthStatePathResolver } from '@framework/ui/auth/auth-state-path-resolver';
import { OnixAdminStoredAuthentication } from '@onix-admin/authentication/onix-admin-stored-authentication';
import { AUTH_TIMEOUTS } from '@shared/auth/auth-timeout';
import { TestAccount } from '@shared/models/auth/test-account';

type OnixAdminAuthenticationWorkerFixtures = {
  adminStorageState: string;
  userStorageState: string;
};

const authenticationFixtureTimeoutMs = AUTH_TIMEOUTS.LOGIN_BASE + runtimeConfig.rateLimitCooldownMs;

export const test = base.extend<{}, OnixAdminAuthenticationWorkerFixtures>({
  adminStorageState: [
    async ({ browser, adminAccount }, use) => {
      const storageStatePath = await ensureStorageState(browser, adminAccount);

      await use(storageStatePath);
    },
    { scope: 'worker', timeout: authenticationFixtureTimeoutMs },
  ],

  userStorageState: [
    async ({ browser, userAccount }, use) => {
      const storageStatePath = await ensureStorageState(browser, userAccount);

      await use(storageStatePath);
    },
    { scope: 'worker', timeout: authenticationFixtureTimeoutMs },
  ],
});

async function ensureStorageState(browser: Browser, account: TestAccount): Promise<string> {
  const storageStatePath = AuthStatePathResolver.resolve(
    runtimeConfig.environment,
    Application.ONIX_ADMIN,
    account.id,
  );

  await OnixAdminStoredAuthentication.ensureValidState(browser, account, storageStatePath);

  return storageStatePath;
}
