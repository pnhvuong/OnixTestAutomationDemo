import { Environment } from './environment/environment.enum';

export interface EnvironmentConfig {
  rateLimitCooldownMs: number;
}

export const environmentConfigs: Record<Environment, EnvironmentConfig> = {
  [Environment.BETA]: {
    rateLimitCooldownMs: 60_000,
  },

  [Environment.TEST]: {
    rateLimitCooldownMs: 60_000,
  },

  [Environment.PRODUCTION]: {
    rateLimitCooldownMs: 300_000,
  },
};
