import { Application } from '@framework/config/application.enum';
import { TestEvidence } from '@framework/reporting/test-evidence';
import { test } from '@onix-shop/fixtures/onix-shop.fixture';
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
    tag: ['@p2', '@os', '@production', '@version'],
  },
  async ({ guestShopPage }, testInfo) => {
    const expectedVersion = getExpectedVersion(Application.ONIX_SHOP);

    await test.step('Verify application version', async () => {
      const actualVersion = await guestShopPage.getVersion();

      await TestEvidence.capturePage(guestShopPage.page, testInfo, 'application-version');

      await testInfo.attach('application-version', {
        body: [`Expected version: ${expectedVersion}`, `Actual version: ${actualVersion}`].join(
          '\n',
        ),
        contentType: 'text/plain',
      });

      expect(actualVersion).toBe(expectedVersion);
    });
  },
);
