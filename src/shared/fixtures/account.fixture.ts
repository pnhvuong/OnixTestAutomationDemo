import { test as base } from '@playwright/test';
import { AccountPairAllocator } from '@shared/auth/account-pair-allocator';
import { TestAccountLoader } from '@shared/auth/test-account-loader';
import { TestAccountRepository } from '@shared/auth/test-account-repository';
import { AccountPair } from '@shared/models/auth/account-pair';
import { TestAccount } from '@shared/models/auth/test-account';

type AccountWorkerFixture = {
  accountPair: AccountPair;
  adminAccount: TestAccount;
  userAccount: TestAccount;
};

export const test = base.extend<{}, AccountWorkerFixture>({
  accountPair: [
    async ({}, use, workerInfo) => {
      const accountRepository = new TestAccountRepository(TestAccountLoader.loadPairs());
      const accountPairAllocator = new AccountPairAllocator(accountRepository);
      const accountPair = accountPairAllocator.allocate(workerInfo.parallelIndex);

      await use(accountPair);
    },
    { scope: 'worker' },
  ],

  adminAccount: [
    async ({ accountPair }, use) => {
      await use(accountPair.admin);
    },
    { scope: 'worker' },
  ],

  userAccount: [
    async ({ accountPair }, use) => {
      await use(accountPair.user);
    },
    { scope: 'worker' },
  ],
});

export { expect } from '@playwright/test';
