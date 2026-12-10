---
name: automation-test-implement
description:
  Implement an approved Playwright UI or API test plan, validate the changes, and hand them over for
  human review.
---

# Implement an approved Playwright test plan

## Start from the approved plan

- Read the saved plan and any user checklist. Use the approved expected results as the review
  baseline.
- If a finding changes the scope or expected behavior, explain it and request approval for a revised
  plan.
- Inspect the relevant fixtures, helpers and existing specs before adding code.
- For UI tests, follow `docs/conventions/ui-tests.md` in the automation package.

## Implement and validate

- Implement the approved scenarios within the automation package. Review assertions against the
  plan, including cases that should fail. Check fixture roles, data and isolation.
- Run `npm run typecheck`, `npx prettier --check <files>`, configured lint and any checks required
  by the plan or checklist.
- Preview the selection with `--list`, then run the affected specs in the approved environment using
  the script in `package.json`. Count a test as passed only after it runs and passes.
- Open each required report attachment. Confirm it shows the expected state or data and keep the
  evidence available for review.
- Use evidence to distinguish test failures from product, data or environment issues. Fix in-scope
  issues and rerun affected checks. Investigate repeated failures before retrying.

## Implementation report

- Save `<feature>.implementation-report.md` beside `<feature>.plan.md`. Put the target scenario
  result first. Link to the plan, changed files and available evidence.
- Record the environment, commands, available exit codes and test counts by outcome. Report
  discovery, guard checks and diagnostic runs separately. Mark each unexecuted check as `NOT RUN`
  with its reason.
- Summarize self-review findings, fixes, rerun results and open issues. Include a short checklist
  for approval criteria and user checks. Check only items supported by evidence. Keep secrets and
  sensitive test data out of the report.

## Hand over for human review

1. Choose the status after validation and record it in the report.
   - `READY_FOR_HUMAN_REVIEW` when all approved scenarios are implemented and reviewed, required
     checks pass, and all user checklist items are satisfied.
   - `REVIEW_REQUIRED_WITH_ISSUES` when there are changes to review and a required check remains
     incomplete or an issue remains. Identify each outstanding issue.
   - `BLOCKED` when a missing decision, permission or dependency prevents further progress and there
     are no changes ready for review. Report what you tried and the specific input or action needed.
2. Lead the handover with the status and report link. Summarize the results and link to the
   evidence. For either review status, explicitly invite the user to **Approve implementation** or
   **Request changes**. Use an interactive review prompt when the session supports it for this
   decision. Otherwise put the invitation in the final message and end the turn to wait for a reply.
3. Keep the review status while waiting for a decision. Approval to start implementation does not
   count as approval of the result.
   - If the user requests changes, address the feedback, rerun affected checks, update the same
     report and ask for review again.
   - Record `HUMAN_APPROVED` in that report only after the user explicitly approves the
     implementation and any remaining issues have been resolved or accepted. Record accepted
     exceptions and preserve actual check results, including failures and checks marked `NOT RUN`.
