import type { AccountPair } from '@shared/models/auth/account-pair';
import type { TestAccount } from '@shared/models/auth/test-account';
import { requireEnvironmentVariable } from '../../framework/config/environment-variable.ts';
import { AccountType } from '../models/auth/account-type.ts';

export class TestAccountLoader {
  private static readonly ACCOUNT_VARIABLE_PATTERN = /^(?:ADMIN|USER)_(\d+)_(?:ID|EMAIL|PASSWORD)$/;

  private constructor() {}

  public static loadPairs({ allowEmpty = false } = {}): readonly AccountPair[] {
    const indexes = this.findConfiguredPairIndexes();

    if (indexes.length === 0 && !allowEmpty) {
      throw new Error(
        '[TestAccountLoader] No admin/user test account pairs are configured. ' +
          'Expected variables such as ADMIN_01_ID, ADMIN_01_EMAIL, ADMIN_01_PASSWORD, ' +
          'USER_01_ID, USER_01_EMAIL, and USER_01_PASSWORD.',
      );
    }

    const pairs = indexes.map((index) => this.createPair(index));

    this.validateUniquePairs(pairs);

    return Object.freeze(pairs);
  }

  private static findConfiguredPairIndexes(): readonly number[] {
    const indexes = new Set<number>();

    for (const [variableName, value] of Object.entries(process.env)) {
      const match = this.ACCOUNT_VARIABLE_PATTERN.exec(variableName);

      if (!match || !value?.trim()) {
        continue;
      }

      const indexText = match[1];

      if (!indexText) {
        continue;
      }

      const index = Number(indexText);

      if (!Number.isInteger(index) || index <= 0) {
        throw new Error(
          `[TestAccountLoader] Invalid account index in environment variable '${variableName}'.`,
        );
      }

      if (this.formatIndex(index) !== indexText) {
        throw new Error(
          `[TestAccountLoader] Account index in environment variable '${variableName}' ` +
            'must use its canonical numbered format.',
        );
      }

      indexes.add(index);
    }

    return [...indexes].sort((first, second) => first - second);
  }

  private static createPair(index: number): AccountPair {
    const indexText = this.formatIndex(index);

    return {
      id: `pair-${indexText}`,
      admin: this.createAccount(indexText, AccountType.ADMIN),
      user: this.createAccount(indexText, AccountType.USER),
    };
  }

  private static createAccount(indexText: string, type: AccountType): TestAccount {
    const prefix = `${type.toUpperCase()}_${indexText}`;

    return {
      id: requireEnvironmentVariable(`${prefix}_ID`),
      type,
      email: requireEnvironmentVariable(`${prefix}_EMAIL`),
      password: this.requirePassword(`${prefix}_PASSWORD`),
    };
  }

  private static requirePassword(name: string): string {
    const value = process.env[name];

    if (!value?.trim()) {
      throw new Error(`Required environment variable '${name}' is missing or blank.`);
    }

    return value;
  }

  private static validateUniquePairs(pairs: readonly AccountPair[]): void {
    const pairIds = new Set<string>();
    const accountIds = new Set<string>();
    const accountEmails = new Set<string>();

    for (const pair of pairs) {
      const normalizedPairId = this.normalize(pair.id);

      if (pairIds.has(normalizedPairId)) {
        throw new Error(`[TestAccountLoader] Duplicate account pair ID '${pair.id}'.`);
      }

      pairIds.add(normalizedPairId);

      this.validateUniqueAccount(pair.admin, accountIds, accountEmails);
      this.validateUniqueAccount(pair.user, accountIds, accountEmails);

      if (this.normalize(pair.admin.email) === this.normalize(pair.user.email)) {
        throw new Error(
          `[TestAccountLoader] Account pair '${pair.id}' uses the same email for both admin and user.`,
        );
      }
    }
  }

  private static validateUniqueAccount(
    account: TestAccount,
    accountIds: Set<string>,
    accountEmails: Set<string>,
  ): void {
    const normalizedId = this.normalize(account.id);
    const normalizedEmail = this.normalize(account.email);

    if (accountIds.has(normalizedId)) {
      throw new Error('[TestAccountLoader] A test account ID is configured more than once.');
    }

    if (accountEmails.has(normalizedEmail)) {
      throw new Error('[TestAccountLoader] A test account email is configured more than once.');
    }

    accountIds.add(normalizedId);
    accountEmails.add(normalizedEmail);
  }

  private static normalize(value: string): string {
    return value.trim().toLowerCase();
  }

  private static formatIndex(index: number): string {
    return String(index).padStart(2, '0');
  }
}
