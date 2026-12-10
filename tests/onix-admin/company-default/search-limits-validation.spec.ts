import { NavigationTarget } from '@onix-admin/constants/navigation';
import { test } from '@onix-admin/fixtures/onix-admin.fixture';
import { SearchLimitsFlow } from '@onix-admin/flows/company-defaults/search-limits.flow';
import { SwitchOrganizationFlow } from '@onix-admin/flows/switch-organization.flow';
import { LanguageDefaultsPage } from '@onix-admin/pages/company-defaults/language-defaults.page';
import { SearchLimitsPage } from '@onix-admin/pages/company-defaults/search-limits.page';
import { COMPANIES } from '@shared/reference-data/companies';

test.describe(
  'Company Defaults > Search Limits',
  {
    tag: ['@p3', '@oa', '@smoke'],
  },
  () => {
    let searchLimitsPage: SearchLimitsPage;
    let searchLimitsFlow: SearchLimitsFlow;
    let languageDefaultsPage: LanguageDefaultsPage;

    test.beforeAll(async ({ sharedAdminPage }) => {
      const switchOrganizationFlow = new SwitchOrganizationFlow(sharedAdminPage);

      searchLimitsPage = new SearchLimitsPage(sharedAdminPage);
      searchLimitsFlow = new SearchLimitsFlow(sharedAdminPage);
      languageDefaultsPage = new LanguageDefaultsPage(sharedAdminPage);

      await switchOrganizationFlow.ensureCurrentOrganization(COMPANIES.SUPPLIER);
    });

    test.beforeEach(async () => {
      await searchLimitsFlow.openSearchLimits();
    });

    test('should restrict input to four characters', async () => {
      await test.step('Enter a search limit exceeding four characters', async () => {
        await searchLimitsPage.setSearchLimit('12345');
      });

      await test.step('Verify search limit is restricted to four characters', async () => {
        await searchLimitsPage.expectSearchLimit('1234');
      });
    });

    test('should require a search limit value', async () => {
      await test.step('Clear the search limit', async () => {
        await searchLimitsPage.setSearchLimit('');
      });

      await test.step('Verify the required validation message', async () => {
        await searchLimitsPage.expectValidationMessage('Required');
      });
    });

    const invalidBoundaryCases = [
      {
        name: 'minimum',
        value: '49',
        expectedMessage: 'Min value is 50',
      },
      {
        name: 'maximum',
        value: '1001',
        expectedMessage: 'Max value is 1000',
      },
    ];

    for (const { name, value, expectedMessage } of invalidBoundaryCases) {
      test(`should validate ${name} search limit`, async () => {
        await test.step(`Enter invalid search limit '${value}'`, async () => {
          await searchLimitsPage.setSearchLimit(value);
        });

        await test.step(`Verify validation message '${expectedMessage}'`, async () => {
          await searchLimitsPage.expectValidationMessage(expectedMessage);
        });
      });
    }

    test('should discard unsaved changes', async () => {
      const originalValue = await searchLimitsPage.getSearchLimit();
      const newValue = originalValue === '150' ? '200' : '150';

      await test.step('Modify search limit without saving', async () => {
        await searchLimitsPage.setSearchLimit(newValue);
        await searchLimitsPage.expectSearchLimit(newValue);
      });

      await searchLimitsFlow.navigateToAndDiscardChanges(NavigationTarget.LANGUAGE_DEFAULTS);

      await test.step('Verify navigation to Language Defaults', async () => {
        await languageDefaultsPage.waitUntilLoaded();
      });

      await test.step('Verify unsaved changes were discarded', async () => {
        await searchLimitsFlow.openSearchLimits();
        await searchLimitsPage.expectSearchLimit(originalValue);
      });
    });

    test('should save and persist a valid search limit', { tag: ['@smoke'] }, async () => {
      const originalValue = await searchLimitsPage.getSearchLimit();
      const newValue = originalValue === '150' ? 200 : 150;

      try {
        await searchLimitsFlow.updateSearchLimit(newValue);

        await test.step('Verify search limit persists after reopening the page', async () => {
          await searchLimitsFlow.openSearchLimits();
          await searchLimitsPage.expectSearchLimit(String(newValue));
        });
      } finally {
        await test.step('Restore the original search limit', async () => {
          await searchLimitsFlow.openSearchLimits();
          await searchLimitsFlow.updateSearchLimit(Number(originalValue));
        });
      }
    });
  },
);
