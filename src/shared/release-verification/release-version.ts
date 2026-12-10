import { Application } from '@framework/config/application.enum';
import { Environment } from '@framework/config/environment/environment.enum';
import { runtimeConfig } from '@framework/config/runtime.config';

import fs from 'node:fs';
import path from 'node:path';

type ReleaseVersions = Record<string, string>;

export function assertProductionEnvironment(): void {
  if (runtimeConfig.environment !== Environment.PRODUCTION) {
    throw new Error('Release verification requires TEST_ENV=production.');
  }
}

export function getExpectedVersion(application: Application): string {
  const filePath = path.resolve(
    process.env.RELEASE_VERSIONS_FILE ?? '.local/release-versions.json',
  );

  if (!fs.existsSync(filePath)) {
    throw new Error(`[Release Verification] Version file not found: ${filePath}`);
  }

  const versions = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as ReleaseVersions;
  const expectedVersion = versions[application];

  if (!expectedVersion) {
    throw new Error(`[Release Verification] Missing expected version for '${application}'.`);
  }

  return expectedVersion;
}
