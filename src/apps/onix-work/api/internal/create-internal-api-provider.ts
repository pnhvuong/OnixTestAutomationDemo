import type { Page } from '@playwright/test';

import { ApiLogger } from '@framework/api/api-logger';
import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { OnixWorkInternalApiProvider } from './onix-work-internal-api.provider';

export function createInternalApiProvider(
  page: Page,
  logger?: ApiLogger,
): OnixWorkInternalApiProvider {
  return new OnixWorkInternalApiProvider(
    page.context().request,
    runtimeConfig.getApplicationBaseUrl(Application.ONIX_WORK),
    logger ?? new ApiLogger(),
  );
}
