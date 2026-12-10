import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { AuthStatePathResolver } from '@framework/ui/auth/auth-state-path-resolver';
import { OnixConsoleAccountLoader } from '@onix-console/authentication/onix-console-account-loader';
import { OnixConsoleStoredAuthentication } from '@onix-console/authentication/onix-console-stored-authentication';
import { test as base } from '@playwright/test';

type OnixConsoleAuthenticationWorkerFixtures = {
  readonlyConsoleAuthState: string;
};

export const test = base.extend<{}, OnixConsoleAuthenticationWorkerFixtures>({
  readonlyConsoleAuthState: [
    async ({ browser }, use) => {
      const account = OnixConsoleAccountLoader.loadReadonly();

      const storageStatePath = AuthStatePathResolver.resolve(
        runtimeConfig.environment,
        Application.ONIX_CONSOLE,
        'readonly',
      );

      await OnixConsoleStoredAuthentication.ensureValidState(browser, account, storageStatePath);

      await use(storageStatePath);
    },
    { scope: 'worker' },
  ],
});
