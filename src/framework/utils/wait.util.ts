import { expect } from '@playwright/test';

export class WaitUtil {
  private constructor() {}

  public static async waitForResult<T>(
    resolver: () => Promise<T | null>,
    options?: {
      timeout?: number;
      message?: string;
    },
  ): Promise<T> {
    let result: T | null = null;

    await expect
      .poll(
        async () => {
          result = await resolver();
          return result;
        },
        {
          timeout: options?.timeout ?? 10_000,
          message: options?.message ?? 'Expected state was not detected',
        },
      )
      .not.toBeNull();

    return result!;
  }

  public static async tryWaitForResult<T>(
    resolver: () => Promise<T | null>,
    timeoutMs: number = 10_000,
  ): Promise<T | null> {
    const deadline = Date.now() + timeoutMs;
    do {
      const result = await resolver();
      if (result !== null) {
        return result;
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    } while (Date.now() < deadline);

    return null;
  }
}
