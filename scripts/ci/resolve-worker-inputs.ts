import { appendFileSync } from 'node:fs';
import { config } from 'dotenv';

import { Environment } from '../../src/framework/config/environment/environment.enum.ts';
import { TestAccountLoader } from '../../src/shared/auth/test-account-loader.ts';

function main(): void {
  const workerInput = (process.env.INPUT_WORKERS ?? 'Auto').trim().toLowerCase();

  const isAuto = workerInput === 'auto';
  const requestedWorkers = Number(workerInput);

  if (!isAuto && (!Number.isSafeInteger(requestedWorkers) || requestedWorkers < 1)) {
    throw new Error('Workers must be Auto or a positive integer.');
  }

  const environment = process.env.TEST_ENV;

  if (!environment || !Object.values(Environment).includes(environment as Environment)) {
    throw new Error(`Unsupported environment: ${environment ?? ''}`);
  }

  const envFile = `.env.${environment}`;
  const { error } = config({ path: envFile });

  if (error) {
    throw new Error(`Failed to load environment configuration: ${envFile}`);
  }

  const accountPairs = TestAccountLoader.loadPairs({
    allowEmpty: true,
  });

  const maxWorkers = Math.max(1, accountPairs.length);

  const workerCount =
    environment === Environment.PRODUCTION
      ? 1
      : isAuto
        ? maxWorkers
        : Math.min(requestedWorkers, maxWorkers);

  const githubOutput = process.env.GITHUB_OUTPUT;

  if (!githubOutput) {
    throw new Error('GITHUB_OUTPUT is not available.');
  }

  appendFileSync(githubOutput, `worker_count=${workerCount}\n`);

  console.log(`Environment: ${environment}`);
  console.log(`Worker input: ${workerInput}`);
  console.log(`Available account pairs: ${accountPairs.length}`);
  console.log(`Resolved workers: ${workerCount}`);

  if (!isAuto && requestedWorkers > maxWorkers && environment !== Environment.PRODUCTION) {
    console.log(
      `Requested ${requestedWorkers} workers, limited to ${maxWorkers} available account pairs.`,
    );
  }
}

main();
