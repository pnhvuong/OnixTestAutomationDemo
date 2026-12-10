import { appendFileSync } from 'node:fs';

const ENVIRONMENTS = {
  Beta: {
    value: 'beta',
    secret: 'E2E_ENV_BETA',
  },
  Test: {
    value: 'test',
    secret: 'E2E_ENV_TEST',
  },
  Production: {
    value: 'production',
    secret: 'E2E_ENV_PROD',
  },
};

const environmentInput = process.env.TARGET_ENVIRONMENT;
const workerInput = (process.env.INPUT_WORKERS ?? 'Auto').trim();
const environment = ENVIRONMENTS[environmentInput];

if (!environment) {
  throw new Error(`Unsupported environment: ${environmentInput ?? ''}`);
}

let workers = '';

if (workerInput.toLowerCase() !== 'auto') {
  const requestedWorkers = Number(workerInput);

  if (!Number.isSafeInteger(requestedWorkers) || requestedWorkers < 1) {
    throw new Error('Workers must be Auto or a positive integer.');
  }

  workers = String(requestedWorkers);
}

const githubEnv = process.env.GITHUB_ENV;
const githubOutput = process.env.GITHUB_OUTPUT;

if (!githubEnv || !githubOutput) {
  throw new Error('GITHUB_ENV and GITHUB_OUTPUT must be available.');
}

appendFileSync(githubEnv, `TEST_ENV=${environment.value}\n`);

appendFileSync(
  githubOutput,
  [
    `secret_name=${environment.secret}`,
    `environment=${environment.value}`,
    `workers=${workers}`,
    '',
  ].join('\n'),
);

console.log(
  `Environment: ${environment.value}, workers: ${workers || 'Playwright config default'}`,
);
