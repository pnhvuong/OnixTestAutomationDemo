# Onix Test Automation Instructions

- Write short sentences in simple English unless the user requests another language.
- Use the project's glossary terms and preserve established names.
- Use short paragraphs and keep each bullet focused on one point.

## Scope

- Keep automation changes in this repository. Run commands from the repository root.
- Use `README.md` for setup, environment files, test commands and report locations.
- Use Azure DevOps and Figma as read-only sources when needed.
- Read product source in other repositories only when the task needs it or the user asks for it. Use
  it as read-only evidence.

## Find the right code

- Start with a similar spec in `tests/`. Follow its fixture imports and reuse existing app helpers
  where they fit.
- For UI work, read `docs/conventions/ui-tests.md` and check `playwright.ui.config.ts`.
- For API work, check `playwright.api.config.ts`, the relevant client and a similar spec.

## Plan and implement

- Before creating or updating a Markdown test specification, read
  `docs/workflows/test-specification.md`.
- Before drafting or updating a Playwright test plan, including a draft in chat, read
  `docs/workflows/test-planning.md`.
- For an approved implementation, use the `automation-test-implement` skill when available.
  Otherwise, read and follow `.agents/skills/automation-test-implement/SKILL.md`.
- Use the agreed environment and role. Keep credentials, API keys and storage state contents out of
  prompts, tool arguments, logs, reports and Git.

## Test integrity

- Base expected results on the approved plan, acceptance criteria or API contract. Cite the source
  and state any assumptions or gaps. Cite repository evidence as `path:line`.
- Record expected and observed behavior separately. If they differ, investigate and report the
  difference with evidence. Do not invent business rules or test evidence.
- Preserve the behavior the test is meant to verify. Do not weaken assertions, change expected
  values or skip scenarios just to make a test pass. Change the expected behavior only when the user
  approves the requirement change.
- Report which checks passed, failed or did not run. Mark checks that did not run as `NOT RUN` and
  give the reason. Count a test as passed only after it runs and passes.

## Validate

- For code changes, run `npm run typecheck`, check changed files with Prettier and run the affected
  UI or API specs in the agreed environment.
- Use `--list` to check which tests the command selects.
