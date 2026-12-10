import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';

function parseJson(value, name) {
  try {
    return JSON.parse(value);
  } catch {
    throw new Error(`${name} must contain valid JSON.`);
  }
}

function validateApplications(applications) {
  if (
    !Array.isArray(applications) ||
    applications.length === 0 ||
    !applications.every(
      (application) =>
        typeof application === 'string' &&
        application.trim().length > 0 &&
        application === application.trim(),
    )
  ) {
    throw new Error('APPLICATIONS_JSON must be a non-empty array of valid application IDs.');
  }

  if (new Set(applications).size !== applications.length) {
    throw new Error('APPLICATIONS_JSON contains duplicate application IDs.');
  }
}

function validateVersions(versions) {
  if (!versions || typeof versions !== 'object' || Array.isArray(versions)) {
    throw new Error('RELEASE_VERSIONS_JSON must be an object keyed by application.');
  }
}

function main() {
  const rawApplications = process.env.APPLICATIONS_JSON;
  const rawVersions = process.env.RELEASE_VERSIONS_JSON;
  const rawApplicationSelection = process.env.TEST_APPLICATION;

  if (!rawApplications?.trim()) {
    throw new Error('APPLICATIONS_JSON is missing.');
  }

  if (!rawVersions?.trim()) {
    throw new Error('RELEASE_VERSIONS_JSON is missing.');
  }

  if (!rawApplicationSelection?.trim()) {
    throw new Error('TEST_APPLICATION is missing.');
  }

  const applications = parseJson(rawApplications, 'APPLICATIONS_JSON');

  const versions = parseJson(rawVersions, 'RELEASE_VERSIONS_JSON');

  validateApplications(applications);
  validateVersions(versions);

  const isAllApplications = rawApplicationSelection.trim().toLowerCase() === 'all';

  const selectedVersions = Object.create(null);
  const skippedApplications = [];

  for (const application of applications) {
    if (!Object.hasOwn(versions, application)) {
      if (isAllApplications) {
        skippedApplications.push(application);
        continue;
      }

      throw new Error(`Missing expected release version for application: ${application}`);
    }

    const version = versions[application];

    if (typeof version !== 'string' || !version.trim()) {
      throw new Error(`Invalid release version for application: ${application}`);
    }

    selectedVersions[application] = version.trim();
  }

  if (Object.keys(selectedVersions).length === 0) {
    throw new Error('No release versions found for the selected applications.');
  }

  const githubEnv = process.env.GITHUB_ENV;

  if (!githubEnv) {
    throw new Error('GITHUB_ENV is not available.');
  }

  const outputFile = '.local/ci-release-versions.json';

  mkdirSync('.local', { recursive: true });

  writeFileSync(outputFile, `${JSON.stringify(selectedVersions, null, 2)}\n`, { mode: 0o600 });

  appendFileSync(githubEnv, `RELEASE_VERSIONS_FILE=${outputFile}\n`);

  if (skippedApplications.length > 0) {
    console.log(`Skipped applications without release versions: ${skippedApplications.join(', ')}`);
  }
}

main();
