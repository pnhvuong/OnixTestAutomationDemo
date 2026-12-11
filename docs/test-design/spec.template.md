# *App* — *Behavior under test* — Test specification

## Goal and scope

- *Behavior to verify in the app UI or API.*
- *List each entry point or variant in its own bullet. Include the scenario ID when useful.*

## Test context

- **Environment**: *Target environment.*
- **Test company**: *Confirmed company, when applicable.*
- **Test account**: *Account type used for the scenarios.*

## Test flow

Use an inline Mermaid sequence diagram when requested or when it helps explain handoffs, step order,
or failure recovery. Replace the example actors and messages with those for the scenario. Show only
the applicable steps and outcomes.

```mermaid
sequenceDiagram
    actor Admin
    participant App as Application under test
    actor User as Test user

    Note over Admin,App: Setup before the test group
    Admin->>App: Prepare the required test state

    opt Setup succeeds
        User->>App: Perform the scenario action
        Note over App,User: State the expected result
    end

    Note over Admin,App: Run cleanup even if setup or the test fails
    Admin->>App: Restore the starting state if needed and verify it
    alt Starting state is verified
        Admin->>App: Remove temporary test data if present and verify removal
    else Starting state cannot be verified
        Note over Admin: Report incomplete cleanup
    end
```

## Test setup

### Roles and privileges

*Who prepares access, where they do it, and when.*

1. *Prepare the role or access.*
2. *Assign the role if needed and state what access must be in effect.*

| Privilege group | Privilege | Required value |
| --- | --- | --- |
| *Group* | *Privilege or access level* | *Value* |

### Test data and settings

1. *Records or settings to create, reuse, or change.*
2. *Data and settings that must be in place before the scenario.*

## Scenarios

*State any preconditions shared by all scenarios once. Under each scenario, include only additional preconditions.*

### S01 — *Observable behavior*

**Preconditions**

- *Conditions that must be true when the scenario starts.*

**Steps**

1. *First action.*
2. *Next action. Add steps as needed.*

**Expected result**

- *Observable result or state change, with any conditions and its source.*

## Cleanup

*Who runs cleanup and when, including after partial setup or a failed test.*

1. *State to restore and how to verify it.*
2. *Temporary items to remove, their prerequisites, and how to verify removal.*

*What to keep or report if cleanup cannot finish.*

## References

- *Source for the expected result or key constraint. Use* `path:line` *for repository evidence.*

## Open items

- *Decision or expected result that still needs confirmation.*
