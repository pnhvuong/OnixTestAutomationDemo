import { promises as fs } from 'node:fs';
import path from 'node:path';

import { Browser, Page } from '@playwright/test';

export interface StoredAuthenticationOptions {
  readonly baseUrl: string;

  readonly login: (page: Page) => Promise<void>;
  readonly isStorageStateValid: (page: Page) => Promise<boolean>;

  readonly prepareLogin?: (page: Page) => Promise<void>;

  readonly prepareValidation?: (page: Page) => Promise<void>;
}

export class StoredAuthenticationService {
  private constructor() {}

  public static async ensureValidState(
    browser: Browser,
    storageStatePath: string,
    options: StoredAuthenticationOptions,
  ): Promise<void> {
    if (await this.exists(storageStatePath)) {
      const isValid = await this.isStateValid(browser, storageStatePath, options);

      if (isValid) {
        return;
      }

      console.info(`[StoredAuthentication] Invalid state at '${storageStatePath}'. Regenerating.`);
    }

    await this.createState(browser, storageStatePath, options);
  }

  private static async isStateValid(
    browser: Browser,
    storageStatePath: string,
    options: StoredAuthenticationOptions,
  ): Promise<boolean> {
    const context = await browser.newContext({
      baseURL: options.baseUrl,
      storageState: storageStatePath,
    });

    try {
      const page = await context.newPage();

      if (options.prepareValidation) {
        await options.prepareValidation(page);
      } else {
        await page.goto('/');
      }

      return await options.isStorageStateValid(page);
    } catch (error) {
      const reason = error instanceof Error ? error.message.split('\n')[0] : String(error);
      console.info(`[StoredAuthentication] State validation failed: ${reason}`);
      return false;
    } finally {
      await context.close();
    }
  }

  private static async createState(
    browser: Browser,
    storageStatePath: string,
    options: StoredAuthenticationOptions,
  ): Promise<void> {
    await fs.mkdir(path.dirname(storageStatePath), {
      recursive: true,
    });

    const context = await browser.newContext({
      baseURL: options.baseUrl,
    });

    try {
      const page = await context.newPage();

      await options.prepareLogin?.(page);
      await options.login(page);

      if (!(await options.isStorageStateValid(page))) {
        throw new Error('[StoredAuthentication] Authentication verification failed.');
      }

      const tempPath = `${storageStatePath}.${process.pid}.tmp`;
      await context.storageState({ path: tempPath });
      await fs.rename(tempPath, storageStatePath);
    } finally {
      await context.close();
    }
  }

  private static async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return false;
      }

      throw error;
    }
  }
}
