import { Application } from '@framework/config/application.enum';
import { AUTOMATION_ROOT } from '@framework/config/automation-root';
import { Environment } from '@framework/config/environment/environment.enum';
import path from 'path';

export class AuthStatePathResolver {
  private static readonly AUTH_STATE_DIR = '.playwright/.auth';

  private constructor() {}

  public static resolve(
    environment: Environment,
    application: Application,
    stateKey: string,
  ): string {
    const normalizedStateKey = stateKey.trim().toLowerCase();

    if (!/^[a-z0-9_-]+$/.test(normalizedStateKey)) {
      throw new Error('[AuthStatePathResolver] Invalid storage state key.');
    }

    return path.resolve(
      AUTOMATION_ROOT,
      this.AUTH_STATE_DIR,
      environment,
      application,
      `${normalizedStateKey}.json`,
    );
  }
}
