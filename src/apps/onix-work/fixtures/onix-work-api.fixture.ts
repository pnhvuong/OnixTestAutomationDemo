import type { Page } from '@playwright/test';

import { test as base } from '@framework/fixtures/api-logger.fixture';

import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { OnixWorkInternalApiProvider } from '@onix-work/api/internal/onix-work-internal-api.provider';
import { OnixWorkPublicApiProvider } from '@onix-work/api/public/onix-work-public-api.provider';

type OnixWorkApiFixtures = {
  api: OnixWorkPublicApiProvider;
  internalApi: (page: Page) => OnixWorkInternalApiProvider;
};

export const test = base.extend<OnixWorkApiFixtures>({
  api: async ({ request, apiLogger }, use) => {
    await use(new OnixWorkPublicApiProvider(request, apiLogger));
  },

  internalApi: async ({ apiLogger }, use) => {
    const baseUrl = runtimeConfig.getApplicationBaseUrl(Application.ONIX_WORK);

    await use(
      (page: Page) => new OnixWorkInternalApiProvider(page.context().request, baseUrl, apiLogger),
    );
  },
});

export { expect } from '@playwright/test';
