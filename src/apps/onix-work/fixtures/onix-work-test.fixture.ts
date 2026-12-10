import { mergeTests } from '@playwright/test';

import { test as apiTest } from './onix-work-api.fixture';
import { test as flowTest } from './onix-work-flow.fixture';

export const test = mergeTests(flowTest, apiTest);

export { expect } from '@playwright/test';
