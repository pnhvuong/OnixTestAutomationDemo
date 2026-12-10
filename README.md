# Onix Test Automation

This repository contains Playwright UI and API tests for Onix applications. The tests are written in TypeScript and run against a selected environment. UI and API tests have separate configurations and reports.

Run the commands from the repository root, where [package.json](package.json) is located.

## Quick start

1. Use Node.js 26 and npm to match CI. Install dependencies with `npm ci --include=dev`.
2. Create `.env.beta` from [.env.example](.env.example) if needed. Add the settings for your suite using [Environment configuration](#environment-configuration).
3. For UI tests, install the browser you plan to use with `npx playwright install chrome`, `npx playwright install msedge`.
4. List the tests for your suite, pick a Beta spec and run it. Use its path from the repository root for `<spec-path>` and its listed UI project name for `<project>`.

| Step | UI | API |
| --- | --- | --- |
| List tests | `npm run test:ui:beta -- --list` | `npm run test:api:beta -- --list` |
| Run a spec | `npm run test:ui:beta -- "<spec-path>" --project="<project>" --workers=1` | `npm run test:api:beta -- "<spec-path>"` |
| Open the report | `npm run report:ui` | `npm run report:api` |

## Environment Configuration

Choose the environment you want to test.

| `TEST_ENV` | Environment file |
| --- | --- |
| `beta` (default) | `.env.beta` |
| `test` | `.env.test` |
| `production` | `.env.production` |

Use [.env.example](.env.example) for variable names and fixture requirements. Use full HTTP or HTTPS base URLs. Keep credentials and API keys out of Git.

- **UI:** Set the base URLs and account settings required by the fixtures your selected specs use. A spec that uses fixtures from multiple apps needs the URLs for those apps.
- **Public API:** Set the API base URL and the key for the company the spec uses. This also applies to UI specs that call the public API.

The selected file must exist even when you set variables in your terminal. By default, terminal variables take priority over values in the file.

## Running Tests

### Choose an environment

Use the [Quick start](#quick-start) commands with the script for your environment.

| Environment | UI script | API script |
| --- | --- | --- |
| Beta | `test:ui:beta` | `test:api:beta` |
| Test | `test:ui:test` | `test:api:test` |
| Production | `test:ui:production` | `test:api:production` |

The base scripts `test:ui` and `test:api` use `TEST_ENV` and default to Beta.\
Before a Production run, use `--list` to review the selected tests. For a UI release check, pass the `production/version.spec.ts` path filter to select the version checks.

### Test discovery and filtering

Playwright finds new `*.spec.ts` files under `tests/` when their paths match a project.\
The [UI configuration](playwright.ui.config.ts) defines the app paths and browsers and excludes API folders. It excludes tests tagged `@production` when `TEST_ENV` is `beta` or `test`; production runs include them.\
The [API configuration](playwright.api.config.ts) selects `tests/**/api/**/*.spec.ts`.

Place Playwright options after `--` in npm commands. Add `--list` to preview the selected tests without running them. An empty environment file is enough for discovery.

Use`--project="*-chrome"` for Google Chrome, or `--project="*-edge"` for Microsoft Edge. Without a project filter, the UI command selects all three browsers. Onix supports Google Chrome and Microsoft Edge.

| Option | Purpose |
| --- | --- |
| `--project` | Select a browser project or the API project. |
| `--grep` | Include matching tests, for example `--grep "@smoke"`. |
| `--grep-invert` | Exclude matching tests, for example `--grep-invert "@smoke"`. |
| `--debug` | Run with the Playwright Inspector. |
| `--ui` | Open Playwright UI mode. |

Local UI runs open a browser window by default.\
CI runs UI tests in headless mode.

Run `npm run test:ui:open` to open Playwright UI mode.

### Run tests in parallel

For fixtures that use numbered admin and user accounts, use one account pair per worker.\
If you have one pair, run with `--workers=1`.\
Onix Shop UI projects can run tests from the same file in parallel.

Leave all fields blank for unused account pairs. If any field is set, fill in all fields in that pair. The UI workflow uses the same validation as the account fixture before setting the worker limit.

### Check a release version

The Production release checklist currently checks the versions of Onix Work, Onix Admin and Onix Shop. Copy the version file template to `.local/release-versions.json` and set the expected versions for the release. Set `RELEASE_VERSIONS_FILE` to use a different file.

Run `npm run test:ui:production -- production/version.spec.ts --project="*-chrome" --list` to preview the version checks on Chrome. Remove `--list` to run the checks.

## Test Reports and Artifacts

Run `npm run report:ui` or `npm run report:api` to open the Playwright HTML report for your suite.

| Output | UI | API |
| --- | --- | --- |
| Playwright HTML report | `playwright-report/ui/` | `playwright-report/api/` |
| Test artifacts | `test-results/ui/` | `test-results/api/` |
| Allure results | `allure-results/ui/` | `allure-results/api/` |
| Generated Allure report | `allure-report/ui/` | `allure-report/api/` |

For a failed UI test, check the available evidence in the report. The Equipment deletion spec keeps trace disabled because it sends authenticated API requests.

API tests keep trace disabled. Failed tests using the API logger attach `api-activity` with the request method, endpoint path and response status when available. Local runs use zero retries by default.

### Allure reports

| Suite | Generate and open locally | Generate only |
| --- | --- | --- |
| UI | `npm run report:allure:ui` | `npm run report:allure:generate:ui` |
| API | `npm run report:allure:api` | `npm run report:allure:generate:api` |

Run `npm run clean:reports` before testing to clear previous Allure results and reports, Playwright HTML reports, and test artifacts. Allure history is kept.

## Framework Structure

| Path | Purpose |
| --- | --- |
| tests/ | UI and API specs grouped by app |
| src/apps/ | Pages, flows, fixtures and API clients for each app |
| src/shared/ | Fixtures, authentication and data used across apps |
| src/framework/ | Runtime configuration, reporting and common UI and API tools |
| docs/conventions/ | Rules for writing tests |
| docs/workflows/ | Steps for planning and reviewing test work |
| `docs/test-plans/` | Approved test plans and implementation reports |

To add a test, start with a similar spec and follow its fixture imports. For example, the Onix Work API fixture provides access to the app's API clients. For UI tests, follow the app fixture and the page or flow used by the spec.

Read the UI test conventions before adding a UI test. Use the test planning workflow when writing a plan. The plan and its implementation report are stored together in `docs/test-plans/<app>/`. Run `npm run check` to check TypeScript and formatting.

## Continuous Integration

Use the [UI workflow](.github/workflows/web-tests.yml) or the [API workflow](.github/workflows/api-tests.yml) to run a suite from the repository root. Set the matching GitHub Actions secret for each target environment (`E2E_ENV_BETA`, `E2E_ENV_TEST` or `E2E_ENV_PROD`). Each UI workflow run uses one browser. Chrome is the default and Edge is available for manual runs.

For Production version checks in CI, set `RELEASE_VERSIONS_JSON` in the Production GitHub environment from the approved release versions. Review the test selection before running against Production. Open the workflow run to download its Allure report when available.

The [scheduled regression workflow](.github/workflows/scheduled-regression.yml) runs both suites on Test every Saturday at 15:00 UTC (22:00 in Vietnam).\
It runs Chrome UI tests and API tests tagged `@regression`.

GitHub resolves the two reusable workflow files from the same commit as the scheduled workflow. When moving or renaming these files, update the caller paths and commit all three changes together.

The scheduled UI job selects all Chrome projects in one Playwright run. The projects share one worker limit based on the available test account pairs.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Missing variable or invalid URL | Check the selected environment file and any terminal variable with the same name. |
| No tests found | List the suite with `--list`, then add the spec path, project and tag one at a time. |
| Login fails with multiple workers | Check the number of complete account pairs and retry with `--workers=1`. |
| A test fails | Open the failed test in the HTML report and read the first failed assertion. |
