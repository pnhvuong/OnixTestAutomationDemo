import { TEST_PRIORITIES } from '@framework/constants/test-priority';
import { TestEvidence } from '@framework/reporting/test-evidence';
import { CreatedRole } from '@onix-work/api/internal/models/user-role/created-role.model';
import { RolePrivilegeConfigBuilder } from '@onix-work/builders/settings/users-and-roles/role-privilege-config.builder';
import { ACCESS_ACTION_PRIVILEGES } from '@onix-work/constants/settings/users-and-roles/role-privileges/actions/access-action-privilege';
import { PRIVILEGE_GROUPS } from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';
import { UserLicenseType } from '@onix-work/constants/settings/users-and-roles/user-license-type';
import { UserRolePrivilegeConfigFactory } from '@onix-work/factories/settings/users-and-roles/user-role-privilege-config.factory';
import { expect, test } from '@onix-work/fixtures/onix-work-flow.fixture';
import { SettingUsersFlow } from '@onix-work/flows/settings/setting-users.flow';
import { SwitchOrganizationFlow } from '@onix-work/flows/switch-organization.flow';
import { HomePage } from '@onix-work/pages/home.page';
import { ApplicationAccessResult } from '@shared/models/auth/application-access-result';
import { COMPANIES } from '@shared/reference-data/companies';

import * as allure from 'allure-js-commons';

const TEST_COMPANY = COMPANIES.SUPPLIER;

type NoAccessCase = {
  name: string;
  license: UserLicenseType;
  hasOnixWorkAccess: boolean;
};

const noAccessCases = [
  {
    name: 'when user does not have the required license',
    license: UserLicenseType.ONIX_PICK_AND_PACK_USER,
    hasOnixWorkAccess: true,
  },

  {
    name: 'when user does not have Onix Work access',
    license: UserLicenseType.SUPPLIER,
    hasOnixWorkAccess: false,
  },
] satisfies readonly NoAccessCase[];

test.describe('[SSO][OW] Login', () => {
  test.describe.configure({ mode: 'default' });

  let createdRole: CreatedRole | undefined;
  let settingUsersFlow: SettingUsersFlow;

  test.beforeAll(
    'Create temporary role',
    async ({ sharedAdminPage, sharedUserRoleConfigurationFlow }) => {
      settingUsersFlow = new SettingUsersFlow(sharedAdminPage);

      createdRole = await sharedUserRoleConfigurationFlow.createTestRole(TEST_COMPANY);
    },
  );

  test.afterAll(
    'Restore user and delete temporary role',
    async ({ sharedUserRoleConfigurationFlow, userAccount }) => {
      if (!createdRole) return;

      await sharedUserRoleConfigurationFlow.deleteTestRole(
        TEST_COMPANY,
        createdRole,
        userAccount.email,
      );
    },
  );

  test.describe(
    'SSO Login - No access',
    {
      tag: ['@101838', '@p2', '@ow', '@sso', '@login', '@regression'],
    },
    () => {
      for (const testCase of noAccessCases) {
        test(`should deny access ${testCase.name}`, async ({
          sharedUserRoleConfigurationFlow,
          sharedAdminPage,
          unauthenticatedUserPage,
          userAccount,
          loginFlow,
        }, testInfo) => {
          await allure.tms('101838', 'TC 101838');
          await allure.label('priority', TEST_PRIORITIES.P2);
          await allure.severity(allure.Severity.CRITICAL);
          await allure.epic('Onix Work');
          await allure.feature('Authentication');
          await allure.story('SSO Login');

          await allure.parameter('License', testCase.license);
          await allure.parameter('Onix Work Access', String(testCase.hasOnixWorkAccess));

          const rolePrivileges = RolePrivilegeConfigBuilder.create()
            .withActionPrivilege(
              PRIVILEGE_GROUPS.ACCESS,
              ACCESS_ACTION_PRIVILEGES.ONIX_WORK,
              testCase.hasOnixWorkAccess,
            )
            .build();

          const userRolePrivilegeConfig = UserRolePrivilegeConfigFactory.create({
            email: userAccount.email,
            license: testCase.license,
            rolePrivileges,
          });

          await sharedUserRoleConfigurationFlow.configureExistingRolePrivilege(
            TEST_COMPANY,
            createdRole!,
            userRolePrivilegeConfig,
          );

          const previousLastLogin = await settingUsersFlow.getUserLastLogin(userAccount.email);

          const switchOrganizationFlow = new SwitchOrganizationFlow(unauthenticatedUserPage);

          const loginResult = await loginFlow.login(userAccount.email, userAccount.password);

          await switchOrganizationFlow.ensureCurrentOrganization(TEST_COMPANY);

          await test.step('Verify application access is denied', async () => {
            expect(loginResult).toBe(ApplicationAccessResult.ACCESS_DENIED);

            await TestEvidence.capturePage(
              unauthenticatedUserPage,
              testInfo,
              'No Access page after denied login',
              { attachUrl: true },
            );
          });

          await test.step('Verify Last Login is not changed', async () => {
            const currentLastLogin = await settingUsersFlow.getUserLastLogin(userAccount.email);

            expect(currentLastLogin).toBe(previousLastLogin);

            await settingUsersFlow.scrollToUserLastLogin(userAccount.email);

            await TestEvidence.capturePage(
              sharedAdminPage,
              testInfo,
              'Last Login after denied login',
            );
          });
        });
      }
    },
  );

  test.describe(
    'SSO Login - Has access and active',
    {
      tag: ['@101848', '@p2', '@ow', '@sso', '@login', '@smoke', '@regression'],
    },
    () => {
      test('should grant access when user has valid license and Onix Work access', async ({
        sharedUserRoleConfigurationFlow,
        sharedAdminPage,
        unauthenticatedUserPage,
        userAccount,
        loginFlow,
      }, testInfo) => {
        await allure.tms('101848', 'TC 101848');
        await allure.label('priority', TEST_PRIORITIES.P2);
        await allure.severity(allure.Severity.CRITICAL);
        await allure.epic('Onix Work');
        await allure.feature('Authentication');
        await allure.story('SSO Login');

        await allure.parameter('License', UserLicenseType.SUPPLIER);
        await allure.parameter('Onix Work Access', 'true');

        const rolePrivileges = RolePrivilegeConfigBuilder.create().withOnixWorkAccess().build();

        const userRolePrivilegeConfig = UserRolePrivilegeConfigFactory.create({
          email: userAccount.email,
          license: UserLicenseType.SUPPLIER,
          rolePrivileges,
        });

        await sharedUserRoleConfigurationFlow.configureExistingRolePrivilege(
          TEST_COMPANY,
          createdRole!,
          userRolePrivilegeConfig,
        );

        const previousLastLogin = await settingUsersFlow.getUserLastLogin(userAccount.email);

        const switchOrganizationFlow = new SwitchOrganizationFlow(unauthenticatedUserPage);
        const homePage = new HomePage(unauthenticatedUserPage);

        const loginResult = await loginFlow.login(userAccount.email, userAccount.password);

        await switchOrganizationFlow.ensureCurrentOrganization(TEST_COMPANY);

        await test.step('Verify application access is granted', async () => {
          expect(loginResult).toBe(ApplicationAccessResult.ACCESS_GRANTED);
        });

        await test.step('Verify Home page is displayed', async () => {
          await homePage.waitUntilLoaded();

          await TestEvidence.capturePage(
            unauthenticatedUserPage,
            testInfo,
            'Home page after successful login',
            {
              attachUrl: true,
            },
          );
        });

        await test.step('Verify Last Login is updated', async () => {
          const currentLastLogin = await settingUsersFlow.getUserLastLogin(userAccount.email);

          expect(currentLastLogin).not.toBeNull();
          expect(currentLastLogin).not.toBe(previousLastLogin);

          await settingUsersFlow.scrollToUserLastLogin(userAccount.email);

          await TestEvidence.capturePage(
            sharedAdminPage,
            testInfo,
            'Last login after successful login',
          );
        });
      });
    },
  );
});
