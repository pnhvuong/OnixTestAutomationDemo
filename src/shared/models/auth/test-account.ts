import { AccountType } from './account-type';

export interface TestAccount {
  readonly id: string;
  readonly type: AccountType;
  readonly email: string;
  readonly password: string;
}
