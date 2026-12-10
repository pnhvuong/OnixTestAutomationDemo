import { config as loadDotenv } from 'dotenv';
import { resolve } from 'node:path';
import { AUTOMATION_ROOT } from '../automation-root';
import { Environment } from './environment.enum';

const DEFAULT_ENVIRONMENT = Environment.BETA;

export function loadEnvironment(): Environment {
  const environment = resolveEnvironment();

  const result = loadDotenv({
    path: resolve(AUTOMATION_ROOT, `.env.${environment}`),
  });

  if (result.error) {
    throw new Error(
      `Failed to load environment file '.env.${environment}' from '${AUTOMATION_ROOT}'.`,
      { cause: result.error },
    );
  }

  return environment;
}

function resolveEnvironment(): Environment {
  const value = process.env.TEST_ENV ?? DEFAULT_ENVIRONMENT;

  if (!isEnvironment(value)) {
    throw new Error(
      `Unsupported TEST_ENV '${value}'. Expected one of: ${Object.values(Environment).join(', ')}`,
    );
  }

  return value;
}

function isEnvironment(value: string): value is Environment {
  return Object.values(Environment).some((environment) => environment === value);
}
