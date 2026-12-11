# Create a Playwright test plan instruction

## Understand the scenario

- Read the request and acceptance criteria. Identify the starting conditions, the action and the
  expected result.
- For UI plans, read `docs/conventions/ui-tests.md` and check the target app's specs, fixtures,
  pages and flows. For API plans, check the contract, client and related specs.
- Ask a focused question when a missing detail changes the scenario or expected result.
- Record which details come from the request, code or a live check. List details that still need
  verification.
- If the observed behavior differs from the expected result, record both and ask for clarification
  when the difference affects the plan.

## Verify UI scenarios in a live browser

- A live browser walkthrough is required before creating or updating a UI test plan file. Complete
  it for each in-scope UI scenario and record the environment, confirmed test context, actions
  performed, and observed results. Record expected results separately.

- Before planning or performing a live check, inspect existing fixtures, flows and helpers for
  company switching, role setup, role assignment and cleanup. Use existing methods when they meet
  the scenario. Check their behavior and cleanup order against the specification. Record any gap in
  the draft plan.

- Before changing a user's role for live exploration, confirm the company and test user. Have the
  admin configure the temporary role with the required privileges and assign it before the user
  starts the walkthrough.

- If exploration needs a temporary role, create a uniquely named role for the session. Clean up in
  the same session, even if setup or the check fails. For Onix Work, assign the test user the role
  named by `AUTOMATION_BASE_ROLE_NAME`. For other apps, use the cleanup role from the specification
  or request. If assignment fails, keep the temporary role and report incomplete cleanup. After
  successful assignment, delete the temporary role and verify that it is gone.

- For live exploration, temporary test data may be created, changed, and cleaned up when authorized
  and permitted by the active mode. If a required change is blocked, complete the available
  read-only checks and report the blocked steps.

- Open the target app and walk through the scenario. Use Playwright MCP when available. Check
  current behavior and record the locators the plan needs.

- When the user wants to watch the walkthrough, use a headed browser. Open the app in a tab managed
  by Playwright MCP, using an isolated context if you need to load saved authentication. Select that
  tab and verify that it shows the target screen. Leave it open after the check.

- Use the app, environment, test company, and role from the spec. Use an environment named in the
  planning request if it differs from the spec. Confirm the account and company apply to that
  environment before exploring. Use the URL from that environment's config.

- Ask before changing MCP settings for an exploration task.

- Reuse an authorized session for the same app, environment and role. Resolve the target URL and the
  matching storage state path outside the browser snippet. If the browser tool supports loading
  state by path, pass the absolute path directly to Playwright's
  `browser.newContext({ storageState: statePath })`. Open a page in that context, navigate it to the
  target URL, and verify that the authenticated app is visible before starting the walkthrough.

- If the browser snippet fails before navigation, identify which step failed and try a focused
  recovery. A blank tab or a script error does not establish that the saved session expired.

- If the state is missing, expired or cannot be loaded, sign in with the matching account
  credentials from the selected environment's `.env` file. Use the app's existing account loader,
  auth fixture and login flow when available. Select the account for the required role and
  environment. If the browser cannot use those helpers, use another supported sign-in method that
  keeps credentials out of tool arguments, prompts, logs and plans. Keep storage state contents out
  of those outputs too. If sign-in cannot be completed, report the specific blocker.

- After an authorized sign-in, save reusable state to the path used by the app if the session
  permits it.

- Confirm the target screen before recording locators. If access fails, try a specific recovery
  once. If the live check cannot run or finish, report the blocker and missing evidence in chat. Use
  `NOT RUN` for checks that did not run. Keep any explicitly requested source-only draft in chat.

### When planning mode blocks test data setup

- Treat creating a temporary role, changing its privileges, assigning it to a user, restoring the
  user's role, and deleting the temporary role as test data setup and cleanup. These actions change
  the target environment. Run them only when authorized and allowed by the active mode.
- In Codex Plan mode, or in GitHub Copilot when its planning mode restricts changes, inspect the
  existing helpers and run available read-only checks. Use an existing test user only after
  confirming that the environment, company, and role match the specification.
- If the walkthrough needs a blocked change, draft the plan in chat and mark each unperformed check
  `NOT RUN`. State what evidence is missing. Once the active mode permits changes, complete the
  authorized setup, walkthrough, and cleanup in the same session using the steps above.
- Reuse evidence from a separate walkthrough if it covers the same scenario and records the
  environment, company, role, actions, observed result, and cleanup outcome when applicable. Keep
  the live walkthrough and approval requirements below before saving the plan.

## Plan content

Use a structure that fits the task. Add sections when they help the reviewer understand the scenario
or make a decision.

- State the goal, scope and target test environment.
- Cite the evidence and note any assumptions or open questions. If live exploration used another
  environment, name it.
- Describe each scenario's starting conditions, action, expected result and how the test will verify
  that result.
- Include roles, test data, cleanup or required evidence when they affect the scenario or how it
  will run.
- For tests that need temporary roles, describe how each test group creates and cleans up its own
  role, including cleanup after partial setup or test failure.
- Add implementation notes or a short code snippet when they help explain feasibility, reuse or a
  key check. Leave complete specs and helpers for implementation.

## Draft, review and hand off

- Describe each scenario's prerequisites, the behavior under test, the expected result and how to
  validate it. Include reusable code, likely file changes and open questions when they affect the
  plan.
- Share the draft for review. Use approval the user has already given and confirm its scope if
  unclear.
- Save a UI test plan only after completing the required live browser walkthrough and receiving
  approval to save. Use `docs/test-plans/<app>/<feature>.plan.md` in the package or the path the
  user requests. Report any save error before starting implementation.
- When approval also covers implementation, use the `automation-test-implement` skill with the saved
  plan path and the user's checklist. If the skill is missing from the session, read the
  `.agents/skills/automation-test-implement/SKILL.md`. If the file is unavailable too, report where
  the plan was saved and what is blocking the handoff.
