import { TestAccount } from './test-account';

export interface AccountPair {
  readonly id: string;
  readonly admin: TestAccount;
  readonly user: TestAccount;
}
