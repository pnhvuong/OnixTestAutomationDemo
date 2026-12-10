import { requireEnvironmentVariable } from '@framework/config/environment-variable';
import { TestAccount } from '@shared/models/auth/test-account';

export type OnixConsoleAccount = Pick<TestAccount, 'email' | 'password'>;

export class OnixConsoleAccountLoader {
  public static loadReadonly(): OnixConsoleAccount {
    const prefix = 'ONIX_CONSOLE_READONLY';
    return {
      email: requireEnvironmentVariable(`${prefix}_EMAIL`),
      password: requireEnvironmentVariable(`${prefix}_PASSWORD`),
    };
  }
}
