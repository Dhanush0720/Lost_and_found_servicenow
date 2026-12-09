# Design note: SLAs for claim verification and handover

Status: design only. Nothing here is built.

## The problem

The desk should verify a submitted claim within 2 working days and hand an approved item over within 3 working days. Today this is tracked by a target in hours (`x_2334487_lost_and.review.target_hours`) shown as "overdue" in the Desk console, and by the dashboard score *Claims waiting over 2 days*. Neither pauses outside desk hours, and neither leaves a record of when the target was breached.

ServiceNow SLAs (`contract_sla`, `task_sla`) do this properly: business schedules, pause conditions, breach timestamps, and reporting. But an SLA definition can only be attached to a table that extends `task`, and `x_2334487_lost_and_claim` does not.

## Options

| Option | What it means | Verdict |
|---|---|---|
| A. Re-parent the claim table to `task` | Change `x_2334487_lost_and_claim` to extend `task` | Rejected. Re-parenting an existing table moves every claim to new storage, renumbers fields and breaks references and ACLs. This violates "never change a schema in a way that migrates data". |
| B. SLA on the existing handover task | The *Claim Approved Handover* flow already creates a `task` record. Add an SLA definition on `task` for those records | Works for the handover target only. It needs a reliable condition to pick out these tasks, which plain `task` records do not have. |
| C. New child table extending `task` | Add `x_2334487_lost_and_claim_task` (extends `task`) with a reference to the claim and a type: *Verification* or *Handover* | Recommended. New table, no change to existing data. |

## Recommended design (option C)

1. **Table** `x_2334487_lost_and_claim_task`, extends `task`. Extra fields: `claim` (reference to the claim table) and `task_type` (choice: verification, handover). The standard task fields (assignment group, assigned to, state, opened, closed) are inherited.
2. **Verification task.** An after-insert business rule on the claim creates a *Verification* task, assigned to Lost & Found - Desk Staff. When the claim leaves *Submitted*, the same rule closes the task (Approved → Closed Complete, Rejected → Closed Incomplete).
3. **Handover task.** The *Claim Approved Handover* flow creates its task in the new table with type *Handover*, instead of in `task`. Completing the claim closes it, as today.
4. **Schedule.** A desk schedule (`cmn_schedule`), for example Monday to Saturday, 09:00 to 17:00, with college holidays.
5. **SLA definitions** on `x_2334487_lost_and_claim_task`:
   - *Claim verification*: start when `task_type = verification`, stop when the task closes, duration 2 days on the desk schedule.
   - *Item handover*: start when `task_type = handover`, pause while the claimant has been notified and has not come in (optional), stop when closed, duration 3 days.
6. **Views.** The workspace list *Claims → To verify* and the dashboard can then show SLA state (in progress, breached) instead of a computed "overdue".

## What stays the same

- The claim table, its fields, its records and its ACLs.
- The claim state machine and the self-approval guard.
- The `review.target_hours` property can stay until the SLA is trusted, then be retired.

## Effort and risks

- About half a day: one table, one business rule, a flow change, two SLA definitions, a schedule, ACLs for the new table.
- Desk users need read and write on the new task table, so it needs its own ACLs. The `task` ACLs do not cover it on their own.
- The SLA engine runs on task updates and a scheduled job. Breach emails need SLA notifications, which are separate from the app's current notifications.
- Existing open claims get no SLA. Start the SLA only for claims submitted after go-live, or create verification tasks for open claims with a one-off script (dry run first).
