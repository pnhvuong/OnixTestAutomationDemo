import { AccountPair } from '@shared/models/auth/account-pair';
import { TestAccountRepository } from './test-account-repository';

export class AccountPairAllocator {
  public constructor(private readonly repository: TestAccountRepository) {}

  public allocate(parallelIndex: number): AccountPair {
    this.validateParallelIndex(parallelIndex);

    if (parallelIndex >= this.repository.pairCount) {
      throw new Error(
        `[AccountPairAllocator] Cannot allocate account pair for parallel index ${parallelIndex}. ` +
          `Only ${this.repository.pairCount} account pair(s) are available.`,
      );
    }

    return this.repository.getAllPairs()[parallelIndex];
  }

  private validateParallelIndex(parallelIndex: number): void {
    if (!Number.isInteger(parallelIndex) || parallelIndex < 0) {
      throw new Error(
        `[AccountPairAllocator] Parallel index must be a non-negative integer. ` +
          `Received '${parallelIndex}'.`,
      );
    }
  }
}
