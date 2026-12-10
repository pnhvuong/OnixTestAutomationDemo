# UI test conventions

## Specs

- Start with a similar spec in the app. Use the fixture that provides the role and starting state
  the scenario needs.
- Name the test after the behavior it verifies. Follow the suite's tag and reporting conventions.
  When using `test.step`, name each block after the scenario step it covers.
- Show the expected outcome in the spec with a simple assertion or a named check. Use a flow method
  or a dedicated validator for checks that are reused, take several steps or depend on multiple
  business rules.
- Use the existing evidence helper when the scenario requires attachments. Capture evidence once the
  required state is ready. Capture it before the assertion if it is needed on failure.
- Use an existing page action directly when it already expresses the scenario step.

## Pages

- Keep navigation, page-level readiness and access to page components in the page object.
- Use existing route definitions and page methods.

## Components

- Keep selectors, interactions and readiness checks for a UI region in its component. Scope locators
  to the component root.
- Follow the class's existing pattern for declaring and using locators.

## Flows

- Extend `BaseFlow` for UI flows. Reuse an existing flow base class when it fits. If the flow
  defines a constructor, pass `page` to `super(page)` and use the inherited `this.page` when needed.
- Initialize and keep the page objects and components the flow uses. Reuse an existing page's public
  component when it fits. For shared layout components, follow the app's existing pattern.
- Name component fields in camelCase after the UI region they represent. Drop the `Component` suffix
  from the field name. Use a specific name such as `helpAndSupportPanel` for
  `HelpAndSupportPanelComponent`.
- Use one flow method when a scenario step coordinates several page or component actions. Name the
  method after the action it performs or the value it returns.
- Wrap the actions and readiness checks of a public flow method in one `test.step` when it
  coordinates multiple operations. Name the step after the action or result shown in the report.
  Return the value from `test.step` when the method returns a result.
- Include the actions and readiness checks needed for the named result. For example, Onix Admin's
  [`HelpAndSupportFlow.getApplicationVersion()`](../../src/apps/onix-admin/flows/help-and-support.flow.ts)
  opens Help & Support, waits for the panel, and reads the version in one call.
- Use the public methods of pages and components to coordinate the step.
- Name flow variables in specs after their purpose and use the `Flow` suffix.
