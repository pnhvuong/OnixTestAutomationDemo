# Write an automation test specification

Use Agent mode to write a Markdown automation test spec. The approved spec is the input for a separate Playwright planning request.

## 1. Read the sources

- Read the user request, the topic, and its references.
- Check the [intake questions](../test-design/intake-questions.md) and relevant [business rules](../test-design/business-rules.md).
- Check related tests and fixtures when they help clarify setup or terms. Cite repository evidence as `path:line`.

## 2. Confirm scope and test context

- Identify the app, the UI or API surface, and the behavior in scope.
- Use the environment from the request. Use Beta if none is specified.
- For a company-specific scenario, use the company named in the request or scenario sources. If neither names it, check related tests for a candidate and ask the user to confirm.
- Put the environment, confirmed company when needed, and test account type in **Test context**. Record required role details in **Test setup** or **Cleanup** where they are used.
- Ask focused questions when missing information affects scope, preconditions, the expected result, or whether the scenario can run.
- If an answer is required, use the interactive question prompt when available. Otherwise, ask in chat. Wait for the user to answer before creating or updating the spec file. If the user closes the prompt or leaves it unanswered, keep the question open and continue waiting.

## 3. Draft the spec

- Follow the [spec template](../test-design/spec.template.md). Include only applicable sections.
- List each in-scope entry point on its own line. State shared preconditions once and keep scenario-specific conditions with the relevant scenario.
- Cite the source for each expected result.
- Add a **Test flow** diagram when requested or when handoffs, decisions, or failure cleanup are easier to follow visually. Use inline Mermaid. For requested interactive HTML, use `archify` if available and link the output. Check the diagram against the written scenario.

## 4. Review and hand off

- Save the draft at the requested path or at `docs/test-specs/<app>/<topic>.specification.md`.
- Check that the spec contains the inputs planning needs, including any required company name.
- Share the draft and any open items. Apply review feedback and return the revised spec.
- After approval, wait for a separate planning request with the approved spec path. Follow the
  [Playwright planning workflow](test-planning.md). For a UI scenario that requires temporary app
  changes, use Agent mode for authorized setup, the live walkthrough, and cleanup.
