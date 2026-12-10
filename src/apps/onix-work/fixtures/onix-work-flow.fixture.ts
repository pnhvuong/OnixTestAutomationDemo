import { UserRoleConfigurationFlow } from '@onix-work/flows/settings/user-role-configuration.flow';
import { SwitchOrganizationFlow } from '@onix-work/flows/switch-organization.flow';
import { mergeTests } from '@playwright/test';

import { ApiLogger } from '@framework/api/api-logger';
import { test as loggerTest } from '@framework/fixtures/api-logger.fixture';

import { createInternalApiProvider } from '@onix-work/api/internal/create-internal-api-provider';
import { test as onixWorkTest } from '@onix-work/fixtures/onix-work.fixture';
import { OnixWorkPostLoginHandler } from '@onix-work/flows/auth/onix-work-post-login.handler';
import { LoginFlow } from '@shared/flows/auth/login.flow';

const baseTest = mergeTests(onixWorkTest, loggerTest);

type AppFixtures = {
  loginFlow: LoginFlow;
  adminOrganizationFlow: SwitchOrganizationFlow;
  userOrganizationFlow: SwitchOrganizationFlow;
  userRoleConfigurationFlow: UserRoleConfigurationFlow;
};

type AppWorkerFixtures = {
  sharedAdminOrganizationFlow: SwitchOrganizationFlow;
  sharedUserRoleConfigurationFlow: UserRoleConfigurationFlow;
};

export const test = baseTest.extend<AppFixtures, AppWorkerFixtures>({
  loginFlow: async ({ unauthenticatedUserPage }, use) => {
    const postLoginHandler = new OnixWorkPostLoginHandler(unauthenticatedUserPage);

    await use(new LoginFlow(unauthenticatedUserPage, postLoginHandler));
  },

  adminOrganizationFlow: async ({ adminPage }, use) => {
    await use(new SwitchOrganizationFlow(adminPage));
  },

  userOrganizationFlow: async ({ userPage }, use) => {
    await use(new SwitchOrganizationFlow(userPage));
  },

  userRoleConfigurationFlow: async ({ adminPage, adminOrganizationFlow, apiLogger }, use) => {
    const userRoleService = createInternalApiProvider(adminPage, apiLogger).userRoleService;

    const flow = new UserRoleConfigurationFlow(adminPage, adminOrganizationFlow, userRoleService);

    try {
      await use(flow);
    } finally {
      await flow.cleanup();
    }
  },

  sharedAdminOrganizationFlow: [
    async ({ sharedAdminPage }, use) => {
      await use(new SwitchOrganizationFlow(sharedAdminPage));
    },
    { scope: 'worker' },
  ],

  sharedUserRoleConfigurationFlow: [
    async ({ sharedAdminPage, sharedAdminOrganizationFlow }, use) => {
      const logger = new ApiLogger();

      try {
        const userRoleService = createInternalApiProvider(sharedAdminPage, logger).userRoleService;

        const flow = new UserRoleConfigurationFlow(
          sharedAdminPage,
          sharedAdminOrganizationFlow,
          userRoleService,
        );

        await use(flow);
      } catch (error) {
        const logs = logger.getRecentLogs();

        if (logs) {
          console.error('[Worker API Diagnostics] sharedUserRoleConfigurationFlow\n' + logs);
        }

        throw error;
      }
    },
    { scope: 'worker' },
  ],
});

export { expect } from '@playwright/test';
