import { Application } from './application.enum';
import { requireEnvironmentVariable } from './environment-variable';
import { environmentConfigs } from './environment.config';
import { Environment } from './environment/environment.enum';
import { loadEnvironment } from './environment/environment.loader';

class RuntimeConfig {
  readonly environment: Environment;
  readonly rateLimitCooldownMs: number;

  constructor() {
    this.environment = loadEnvironment();

    const environmentConfig = environmentConfigs[this.environment];

    this.rateLimitCooldownMs = environmentConfig.rateLimitCooldownMs;
  }

  public getApplicationBaseUrl(application: Application): string {
    switch (application) {
      case Application.ONIX_WORK:
        return this.getRequiredApplicationUrl('ONIX_WORK_BASE_URL');

      case Application.ONIX_ADMIN:
        return this.getRequiredApplicationUrl('ONIX_ADMIN_BASE_URL');

      case Application.ONIX_SHOP:
        return this.getRequiredApplicationUrl('ONIX_SHOP_BASE_URL');

      case Application.ONIX_CONSOLE:
        return this.getRequiredApplicationUrl('ONIX_CONSOLE_BASE_URL');
    }
  }

  public getOnixWorkApiBaseUrl(): string {
    return this.getRequiredApplicationUrl('ONIX_WORK_API_BASE_URL');
  }

  public getOnixShopGatePassword(): string {
    return requireEnvironmentVariable('ONIX_SHOP_GATE_PASSWORD');
  }

  private getRequiredApplicationUrl(name: string): string {
    const value = requireEnvironmentVariable(name);

    if (!URL.canParse(value)) {
      throw new Error(`Environment variable '${name}' must be an absolute HTTP(S) URL.`);
    }

    const url = new URL(value);

    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error(`Environment variable '${name}' must be an absolute HTTP(S) URL.`);
    }

    return value;
  }
}

export const runtimeConfig = new RuntimeConfig();
