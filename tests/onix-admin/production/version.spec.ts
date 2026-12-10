import { Application } from '@framework/config/application.enum';
import { TestEvidence } from '@framework/reporting/test-evidence';
import { test } from '@onix-admin/fixtures/onix-admin.fixture';
import { HelpAndSupportFlow } from '@onix-admin/flows/help-and-support.flow';
import { expect } from '@playwright/test';
import {
  getExpectedVersion,
  assertProductionEnvironment,
} from '@shared/release-verification/release-version';

test.beforeAll(() => {
  assertProductionEnvironment();
});

test(
  'should match the expected application version',
  {
    tag: ['@p2', '@oa', '@production', '@version'],
  },
  async ({ sharedAdminPage }, testInfo) => {
    const expectedVersion = getExpectedVersion(Application.ONIX_ADMIN);

    const helpAndSupportFlow = new HelpAndSupportFlow(sharedAdminPage);

    await test.step('Verify application version', async () => {
      const actualVersion = await helpAndSupportFlow.getApplicationVersion();

      await TestEvidence.capturePage(sharedAdminPage, testInfo, 'application-version', {
        attachUrl: true,
      });

      expect(actualVersion).toBe(expectedVersion);
    });
  },
);
