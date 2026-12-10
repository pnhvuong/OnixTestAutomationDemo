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

## Explore the UI when needed

- For a UI plan, open the app in the browser and walk through the scenario. Use Playwright MCP when
  available. Check current behavior and record the locators the plan needs. For a source-only task,
  mark live details as unverified.

- Use the app, environment, test company, and role from the spec. Use an environment named in the
  planning request if it differs from the spec. Confirm the account and company apply to that
  environment before exploring. Use the URL from that environment's config.

- Ask before changing MCP settings for an exploration task.

- Reuse an authorized session for the same app, environment and role. If the browser tool supports
  it, load the matching storage state by file path.

- If the state is missing or expired and sign-in is allowed, check the app's existing auth fixture
  and helpers for a supported way to create it. Keep credentials and storage state contents out of
  tool arguments, prompts, logs and plans.

- After an authorized sign-in, save reusable state to the path used by the app if the session
  permits it.

- Confirm the target screen before recording locators. If access fails, try a specific recovery
  once. If required live evidence is still missing, explain the gap and ask whether a source-only
  draft is acceptable.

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
- Add implementation notes or a short code snippet when they help explain feasibility, reuse or a
  key check. Leave complete specs and helpers for implementation.

## Draft, review and hand off

- Describe each scenario's prerequisites, the behavior under test, the expected result and how to
  validate it. Include reusable code, likely file changes and open questions when they affect the
  plan.
- Share the draft for review. Use approval the user has already given and confirm its scope if
  unclear.
- After approval to save, use `docs/test-plans/<app>/<feature>.plan.md` in the package or the path
  the user requests. Report any save error before starting implementation.
- When approval also covers implementation, use the `automation-test-implement` skill with the saved
  plan path and the user's checklist. If the skill is missing from the session, read the
  `.agents/skills/automation-test-implement/SKILL.md`. If the file is unavailable too, report where
  the plan was saved and what is blocking the handoff.
