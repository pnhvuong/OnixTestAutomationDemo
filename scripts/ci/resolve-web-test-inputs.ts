import { appendFileSync } from 'node:fs';

import { Application } from '../../src/framework/config/application.enum.ts';
import { browserConfigs } from '../../src/framework/config/browser.config.ts';
import { Environment } from '../../src/framework/config/environment/environment.enum.ts';
import { TestBrowser } from '../../src/framework/config/test-browser.enum.ts';

const environmentSecrets: Record<Environment, string> = {
  [Environment.BETA]: 'E2E_ENV_BETA',
  [Environment.TEST]: 'E2E_ENV_TEST',
  [Environment.PRODUCTION]: 'E2E_ENV_PROD',
};

function normalize(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function resolveChoice<T extends string>(input: string, choices: readonly T[], label: string): T {
  const normalized = normalize(input);
  const choice = choices.find((value) => value === normalized);

  if (choice === undefined) {
    throw new Error(`Unsupported ${label}: "${input}". Valid values: ${choices.join(', ')}`);
  }

  return choice;
}

function writeGitHubFile(
  filePath: string | undefined,
  values: Record<string, string>,
  fileName: string,
): void {
  if (!filePath) {
    throw new Error(`${fileName} is not available.`);
  }

  appendFileSync(
    filePath,
    Object.entries(values)
      .map(([key, value]) => `${key}=${value}`)
      .join('\n') + '\n',
  );
}

function main(): void {
  const applicationInput = normalize(process.env.TEST_APPLICATION ?? '');

  const application =
    applicationInput === 'all'
      ? 'all'
      : resolveChoice(applicationInput, Object.values(Application), 'application');

  const environment = resolveChoice(
    process.env.TEST_ENVIRONMENT ?? '',
    Object.values(Environment),
    'environment',
  );

  const browser = resolveChoice(
    process.env.TEST_BROWSER ?? '',
    Object.values(TestBrowser),
    'browser',
  );

  const selectedApplications: Application[] =
    application === 'all' ? Object.values(Application) : [application as Application];

  const projects = selectedApplications.map((app) => `${app}-${browser}`);

  const browserChannel = browserConfigs[browser].channel;
  const selectionKey = `${application}-${browser}`;

  writeGitHubFile(
    process.env.GITHUB_ENV,
    {
      TEST_ENV: environment,
    },
    'GITHUB_ENV',
  );

  writeGitHubFile(
    process.env.GITHUB_OUTPUT,
    {
      secret_name: environmentSecrets[environment],
      environment,
      browser_channel: browserChannel,
      selection_key: selectionKey,
      applications_json: JSON.stringify(selectedApplications),
      projects_json: JSON.stringify(projects),
    },
    'GITHUB_OUTPUT',
  );

  console.log(`Web test selection resolved: ${projects.join(', ')} | Environment: ${environment}`);
}

main();
