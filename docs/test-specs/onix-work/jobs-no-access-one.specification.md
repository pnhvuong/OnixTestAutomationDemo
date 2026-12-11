# Onix Work — Jobs hidden from the Modules bar — Test specification

## Goal and scope

- Verify that Onix Work hides **Jobs** when the user's role has **Job** set to **No access**.
- Modules bar (S01, REG-OW-JPR-001, PRM-OW-001).

## Test context

- **Environment**: Beta
- **Test company**: Automation - Supplier
- **Test account**: Dedicated automation user

## Test flow

```mermaid
sequenceDiagram
    actor Admin
    participant Work as Onix Work
    actor User as Dedicated automation user

    Note over Admin,Work: Setup before the test group
    Admin->>Work: Create a temporary role with Onix Work enabled and Job set to No access
    Admin->>Work: Assign the temporary role to the dedicated user

    opt Setup succeeds
        User->>Work: Sign in to Automation - Supplier and inspect the loaded Modules bar
        Note over Work,User: Expected result — Jobs does not appear
    end

    Note over Admin,Work: Run cleanup even if setup or the test fails
    Admin->>Work: Assign the role named by AUTOMATION_BASE_ROLE_NAME
    alt Assignment succeeds
        opt Temporary role exists
            Admin->>Work: Delete the temporary role
        end
        Admin->>Work: Verify that the temporary role is gone
        opt Role absence cannot be verified
            Note over Admin: Report incomplete cleanup
        end
    else Assignment fails
        Note over Admin: Keep any temporary role and report incomplete cleanup
    end
```

## Test setup

### Roles and privileges

1. Before the test group, an admin creates a temporary role in **Automation - Supplier**.
2. The admin assigns the temporary role to the dedicated automation user.

| Privilege group | Privilege or access level | Required value |
| --------------- | ------------------------- | -------------- |
| Access          | Onix Work                 | Enabled        |
| Job             | Group access              | No access      |

## Scenarios

### S01 — Jobs is hidden from the Modules bar

**Preconditions**

- The dedicated automation user has the temporary role.

**Steps**

1. Sign in as the dedicated automation user.
2. Open Onix Work in **Automation - Supplier**.
3. Wait for the Modules bar to load and inspect it.

**Expected result**

- **Jobs** does not appear in the Modules bar. See
  [REG-OW-JPR-001](https://onix-as.ghe.com/Onix-AS/OnixProductBehavior/blob/d6ec60cd2ae86b9d829f11cb8c8d46bd7916c21f/quality-control/manual-regression/Onix%20Work/OnixWork-Regression-High%20level%20%28Jobs%29.md#L9),
  [PRM-OW-001](https://onix-as.ghe.com/Onix-AS/OnixProductBehavior/blob/d6ec60cd2ae86b9d829f11cb8c8d46bd7916c21f/quality-control/manual-regression/Onix%20Work/References/PRM-OW-001-Places%20to%20access%20Jobs.md#L11),
  and the request.

## Cleanup

1. After the test group, the admin assigns the role named by `AUTOMATION_BASE_ROLE_NAME` to the
   dedicated automation user, even if setup or the test fails.
2. If assignment succeeds, delete the temporary role if it exists. Verify that the role is gone.
3. If assignment fails, keep the temporary role. Report incomplete cleanup if assignment fails or
   the temporary role's absence cannot be confirmed.

## References

- [OnixWork-Regression-High level (Jobs)](https://onix-as.ghe.com/Onix-AS/OnixProductBehavior/blob/d6ec60cd2ae86b9d829f11cb8c8d46bd7916c21f/quality-control/manual-regression/Onix%20Work/OnixWork-Regression-High%20level%20%28Jobs%29.md#L9),
  line 9, defines the REG-OW-JPR-001 access objective.
- [PRM-OW-001 — Places to access Jobs](https://onix-as.ghe.com/Onix-AS/OnixProductBehavior/blob/d6ec60cd2ae86b9d829f11cb8c8d46bd7916c21f/quality-control/manual-regression/Onix%20Work/References/PRM-OW-001-Places%20to%20access%20Jobs.md#L11),
  line 11, identifies **Jobs** in the Modules bar. The request specifies that **Jobs** is hidden for
  this scenario.

## Open items

- The current cleanup flow can attempt deletion after a role assignment error. The plan must account
  for the cleanup order above.
  `src/apps/onix-work/flows/settings/user-role-configuration.flow.ts:429`
