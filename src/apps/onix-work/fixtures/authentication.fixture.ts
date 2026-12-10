import { Browser } from '@playwright/test';
import { test as base } from '@shared/fixtures/account.fixture';

import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { OnixWorkStoredAuthentication } from '@onix-work/auth/onix-work-stored-authentication';

import { AuthStatePathResolver } from '@framework/ui/auth/auth-state-path-resolver';
import { AUTH_TIMEOUTS } from '@shared/auth/auth-timeout';
import { TestAccount } from '@shared/models/auth/test-account';

type OnixWorkAuthenticationWorkerFixtures = {
  adminStorageState: string;
  userStorageState: string;
};

const authenticationFixtureTimeoutMs = AUTH_TIMEOUTS.LOGIN_BASE + runtimeConfig.rateLimitCooldownMs;

export const test = base.extend<{}, OnixWorkAuthenticationWorkerFixtures>({
  adminStorageState: [
    async ({ browser, adminAccount }, use) => {
      const storageStatePath = await ensureOnixWorkStorageState(browser, adminAccount);

      await use(storageStatePath);
    },
    { scope: 'worker', timeout: authenticationFixtureTimeoutMs },
  ],

  userStorageState: [
    async ({ browser, userAccount }, use) => {
      const storageStatePath = await ensureOnixWorkStorageState(browser, userAccount);

      await use(storageStatePath);
    },
    { scope: 'worker', timeout: authenticationFixtureTimeoutMs },
  ],
});

async function ensureOnixWorkStorageState(browser: Browser, account: TestAccount): Promise<string> {
  const storageStatePath = AuthStatePathResolver.resolve(
    runtimeConfig.environment,
    Application.ONIX_WORK,
    account.id,
  );

  await OnixWorkStoredAuthentication.ensureValidState(browser, account, storageStatePath);

  return storageStatePath;
}
