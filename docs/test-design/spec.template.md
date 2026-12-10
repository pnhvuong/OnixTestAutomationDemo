# —

Use this template for an automation test specification that a tester can use to draft a Playwright
plan. Save the spec to `docs/test-specs/<app>/<topic>.spec.md`. Remove sections and placeholders
that do not apply.

## Goal and scope

-
-

## Test context

- **Environment**:
- **Test company**:
- **Test user**:

## Test flow

&lt;Add a short Mermaid diagram when actor handoffs, step order, or failure recovery help explain
the test. Show setup, the scenario, and cleanup where applicable.&gt;

## Test setup

1. &lt;Name who prepares the role, privileges, data, or settings. State what they prepare.&gt;
2.

Use **Roles and privileges** and **Test data and settings** as subheadings when they help the reader
scan a longer setup.

## Scenarios

| ID  | Condition | Action | Expected result |
| --- | --------- | ------ | --------------- |
| S01 |           |        |                 |

For API scenarios, include the method, route, request conditions, status, and relevant response
fields. Include side effects and exact messages when they affect the scenario.

## Cleanup

1. &lt;State when cleanup runs, who does it, and what they restore or remove first.&gt;
2.

&lt;Explain how to handle partial setup, test failure, or incomplete cleanup.&gt;

## References and open items

-
-

Use **References** as the heading if there are no open items. Record live UI observations in the
Playwright plan.
