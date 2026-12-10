# Questions for an automation test specification

Use this guide to find information that changes the requested test. Read the topic, supplied
references, [business rules](business-rules.md) and [specification template](spec.template.md).
Check related Playwright tests and fixtures when they clarify setup or feasibility.

Ask only about information that is missing and relevant to the requested scenario. Use answers
already supplied by the user or supported by the relevant source. Ask before treating an unconfirmed
rule or conflicting expectation as a product decision. Continue drafting the scenarios that are
clear and record open questions against affected scenarios.

## 1. Define the test

### Scope and expected behavior

- What behavior should the test verify? Which app, UI or API surface, topic or requirement does it
  cover?
- Which entry points and variants are in scope? What should be deferred?
- For each scenario, what starting state, action and observable result are expected? Where should
  the result be checked?
- Which requirement, contract or confirmed decision supports each expected result? Is the result
  different for a successful action, cancellation or denial?
- Which details affect the result, such as single or multiple selection, layout, language, date,
  status or boundary values? Which combinations are actually requested?

### Environment and access

- Which environment and test company apply? Use the environment named in the request, or Beta when
  none is specified. If a company-specific scenario has no company in the request or sources, check
  related tests for a candidate and ask the user to confirm it.
- Who performs the action and who prepares the test? Are a guest, an existing session or a clean
  sign-in required?
- Which license, account status, app access, role and specific privileges affect the scenario? Is
  organization switching needed? Which additional access allows the user to reach the entry point?

For example, a version check can use an agreed admin account without changing roles. A privilege
test needs the user and relevant access state to be explicit.

### Data, settings and cleanup

- What records, relationships, configuration and settings must exist before the action? Does setup
  have a required order?
- Can the framework create and remove suitable data, including through an API? If existing data is
  used, what characteristics identify a suitable record?
- For a cross-app scenario, which app provides data and which app is under test? How are the records
  matched?
- What data or shared settings does the test change? Who restores or removes them, in what order,
  and how is cleanup verified?
- What should happen after partial setup, failure or retry? Can concurrent tests affect the same
  user, role, setting or record?

When a dedicated user needs a temporary role, confirm the required privileges and the role to
restore before deleting the temporary role. Use this approach only when role changes are relevant to
the scenario.

### UI, API and evidence

- For UI, which entry point and control state matter? Is the control hidden, disabled or followed by
  a message or dialog? Does the scenario need Table or Split layout, a deep link or a new session?
- For API, which method, route, public or internal scope and authentication apply? What request
  values, status, response body and error behavior are expected? Is the API itself under test or
  used for setup and cleanup?
- Are persistence, unchanged state after rejection, side effects or attachments part of the
  requested verification? Is exact message text, response content or a performance threshold
  required?
- What must be checked during planning or live exploration? If the observed result differs from the
  agreed expectation, record both and ask before deciding the affected assertion.

## 2. Check topic-specific conditions

Use the relevant row to identify gaps. These are prompts for discussion, not a list of required test
cases. Consult the business rules for context and confirm unresolved behavior.

| Topic                           | Questions to consider                                                                                                                                                                                                                                                                          |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Equipment creation              | Is Equipment Unique or Non-Unique, and which Product class applies? Is Product required? Do Product Rules, field privileges or a forced Equipment Group affect required fields, visibility, editability or defaults? Which Product properties, pictures, documents or intervals should appear? |
| Ownership defaults              | Do defaults come from the View, Filter or both? Which Owner, Supplier, Location, Area and Contact selections apply? What happens with blank, multiple, special or conflicting selections, or when Product changes?                                                                             |
| Non-Unique Equipment            | Is the record new, previously deleted or already available? What identifies a duplicate? Should confirmation, quantity, transaction history and audit fields be checked?                                                                                                                       |
| Tool Store                      | Which Equipment class and Location or Area settings apply? Is the requested outcome section visibility, quantity, status or reorder values?                                                                                                                                                    |
| Equipment deletion              | Which company is logged in, and who are Owner and Supplier? What connection, Control Category access and role privileges apply? Are Jobs, Issues, Documents, Pictures, competency requirements, Main/Sub links, Maps or Projects present? What happens on cancel, denial and confirmation?     |
| Equipment views                 | Which standard view and layout are in scope? Do class, status, owner, supplier, contact, user location or department, active location, favorite, modification or due date affect inclusion? Which comparable item should be excluded?                                                          |
| Jobs views                      | Which view and layout? Does visibility depend on Job owner, Done By, filed status, Equipment ownership or company connection? Is Job Date sorting or a date boundary in scope?                                                                                                                 |
| Create Job and Quick Inspection | Which action and Job class, for one or multiple Equipment items? Are Sub or Non-Unique items, mixed ownership or restricted connections included? Are the Job class, Form and Control Category available? Is the expected outcome a block, warning or Job details?                             |
| Job defaults                    | Which role, company and Location settings determine Job class, Control Regime, Form, Job Type and Variant? How do language, Checklist links and checkpoint statuses affect defaults? What are the expected Done By, Responsible, Verifier, Tested acc. to, order fields and intervals?         |
| File Job access                 | Is the Job filed or unfiled? Who owns it and who performed it? Which Jobs, Filing Job and Filing Others' Job privileges apply? Which entry point, layout and selection size are covered?                                                                                                       |
| File Job validation             | Which Form, Variant and required properties apply? What are the Job and checkpoint statuses, selected intervals, Job Date and Next Due Date? Are Done By, Responsible and Verifier required? Should each message block filing or allow the user to continue?                                   |
| Filing effects                  | What should change on the Job and on each Equipment item? Which document counts and types, previous document status, Issues, Equipment status, open Jobs, certificates or intervals are in scope? Which settings and existing records affect the outcome?                                      |
| Settings and sign-in            | Which role, license, account status or application access applies? Is the setting default, in use or shared? Should the test check persistence, cancellation, Last Login, a warning or restoration?                                                                                            |
| API and operational checks      | Which contract and company authentication apply? Are language, missing values, invalid input and stable identifiers in scope? For performance, what operation, measurement and threshold are required? For version or robots.txt, where does the expected value come from?                     |

## 3. Close the gaps before planning

For each included scenario, record confirmed starting conditions, action and expected result in the
specification. Keep shared setup once and add scenario-specific conditions where they apply. Record
setup, cleanup and relevant references. List unresolved decisions and the scenarios they affect.
After the user reviews and approves the specification, wait for the separate Playwright planning
request.
