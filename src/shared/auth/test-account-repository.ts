import { AccountPair } from '@shared/models/auth/account-pair';

export class TestAccountRepository {
  private readonly pairs: readonly AccountPair[];

  constructor(pairs: readonly AccountPair[]) {
    if (pairs.length === 0) {
      throw new Error('[TestAccountRepository] At least one account pair is required.');
    }

    this.pairs = pairs;
  }

  public get pairCount(): number {
    return this.pairs.length;
  }

  public getAllPairs(): readonly AccountPair[] {
    return this.pairs;
  }

  public getPairById(pairId: string): AccountPair {
    const normalizedPairId = this.normalizeId(pairId);

    if (!normalizedPairId) {
      throw new Error('[TestAccountRepository] Account pair ID must not be blank.');
    }

    const pair = this.pairs.find(
      (candidate) => this.normalizeId(candidate.id) === normalizedPairId,
    );

    if (!pair) {
      throw new Error(`[TestAccountRepository] Account pair '${pairId}' was not found.`);
    }

    return pair;
  }

  private normalizeId(value: string): string {
    return value.trim().toLocaleLowerCase();
  }
}
