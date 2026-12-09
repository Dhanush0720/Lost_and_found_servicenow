# Campus Lost & Found with AI Matching: project documentation

**Application:** `x_2334487_lost_and` ("Lost and Found with AI Matching")
**Platform:** ServiceNow scoped application built with the ServiceNow SDK (Fluent) 4.14.2
**Instance used for development and testing:** a Personal Developer Instance (PDI)

Related documents:
- `DEMO_GUIDE.md`: one-time setup, a three-minute demo script and the instance test checklist.
- `AUDIT_REPORT.md`: the self-audit and the status of every issue it found.
- `SERVICENOW_MANUAL_STEPS.md`: what has to be done by hand on the instance (Virtual Agent topic, email receiving, desk group, ATF, workspace role).
- `SLA_DESIGN_NOTE.md`: how SLAs would be added without re-parenting the claim table.
- `NOW_ASSIST_NOTE.md`: moving the AI matcher to the Generative AI Controller.

---

## 1. The problem and the idea

Lost property on a campus is usually handled with a paper register at a security desk. Three things go wrong:

- **Owners and finders never meet.** A student who loses a phone does not know an earbud case was handed in at another building, and nobody compares the two.
- **No chain of custody.** It is unclear who received an item, where it was stored and who released it.
- **Unclaimed items pile up.** There is no rule for when an item may be donated or destroyed, or who approves that.

The app replaces the register with one system:

1. Anyone can report a **lost** item or hand in a **found** item: on the web portal, with a three-click "quick hand-in", or by WhatsApp.
2. A **matching engine** compares every lost report with every found item of the same category and suggests likely pairs with a confidence score. An optional AI step re-ranks the suggestions.
3. **Desk staff decide.** The system never matches or releases anything on its own.
4. The owner **claims** the item with proof of ownership. The desk verifies it and hands the item over.
5. Every movement of a found item is written to an **append-only custody log**.
6. Items nobody claims go through a **retention and disposal** process with a desk approval.

## 2. End-to-end workflow

```
 Lost report ─┐                                       ┌─ Claim rejected ──► items back to Open / Stored,
 (portal / WA) │                                       │                     other suggestions restored
               ├─► Matching ─► Suggestion ─► Desk ─► Claim ─► Desk approves ─► Handover ─► Completed
 Found item ──┘   (rules +     (score,      accepts   (proof   (item: Handover   task       (both items
 (portal / quick   optional AI)  band)       or rejects  ≥ 20     pending, custody          Returned,
  hand-in / WA)                                        chars)   "Released")               custody "Returned")

 Found item stored 60+ days, unclaimed ─► Disposal review ─► Desk Staff approval ─► Disposed
                                                          └─ "Keep item" ─────────► Stored + 30-day extension
```

### 2.1 Reporting

| Step | Who | What happens |
|---|---|---|
| Lost report | Signed-in student or staff (portal), or anyone by WhatsApp | A Lost Item is created in state **Open**. The matching engine scores it against stored found items straight away. |
| Found item, by desk staff | Desk / staff / security | A Found Item is created in state **Stored**. Custody log: *Received*, plus *Stored* if a storage location is given. Matching runs. |
| Found item, by a student or by WhatsApp | Finder | The item starts in **Awaiting desk drop-off**, because the desk does not have it yet. It is matched, but no custody is written. |
| Desk confirms drop-off | Desk | State moves to **Stored**; custody *Received* and *Stored* are written with the desk user as handler. |
| Withdraw | The reporter | An open lost report can be withdrawn by its own reporter (state **Withdrawn by reporter**); its suggestions are closed. |

Reporting channels: the portal, **Report by chat** on the portal home (a chat panel that asks one question at a time and files through the same server actions as the report form), the quick hand-in, WhatsApp, the **Service Catalog** (category *Lost & Found*: *Report a lost item* and *Hand in a found item*), and **email** with the subject `Lost: <item>`. The catalog and email paths create the same records as the portal, so matching, guards and custody work the same way.

New found items and new claims are assigned to the **Lost & Found - Desk Staff** group (`assignment_group`), unless a group is already set.

### 2.2 Matching

The rule-based engine (`src/server/business-rules/scoring-engine.ts`) compares a lost report with a found item of the **same category** and awards points only for fields both records have:

| Signal | Points | Notes |
|---|---|---|
| Category | 20 | Must match for a suggestion to be useful. |
| Brand | +15 / −15 | A brand contradiction (e.g. Samsung vs Apple) caps the score at 49 (Low). |
| Colour | +15 exact, +10 same colour family, −15 contradiction | A colour contradiction caps the score at 74 (below High). |
| Location | 10 | Same campus location. |
| Date | 10 (≤ 1 day), 7 (≤ 3 days), 4 (≤ 7 days) | An item "found" before it was last seen caps the score at 49. |
| Description | up to 30 | Title + description, stop-words removed, light stemming and a campus synonym list (e.g. "AirPods" ≈ "earbuds"), compared with Dice overlap. |

`score = earned ÷ max(available, 60) × 100`. A High score also needs brand or colour to be present on both sides.

| Band | Score |
|---|---|
| High | 75–100 |
| Medium | 50–74 |
| Low | 30–49 |
| (no suggestion) | below 30 |

Suggestions are rescored when either item's matching fields change. A suggestion whose rescore falls below 30 is closed as **Superseded**.

**AI re-ranking (optional, off by default)** (`ai-matcher.ts`): an async business rule sends the item and up to 8 same-category candidates with a rule score of at least 15 to an OpenAI-compatible chat endpoint (default: the free Google Gemini tier) in **one** request. The AI returns a 0–100 similarity and a one-line reason for each.

- Final score = `rule × (100 − weight)% + AI × weight%`; the default weight is 40.
- Only title, category, brand, colour, a cleaned description (phone numbers, emails and WhatsApp headers removed), location name and date are sent. No names, phone numbers or user IDs. ID-card photos are never sent.
- If the AI is off, has no key, times out, errors or replies with something unreadable, the rule-based scores stay as they are and a warning is logged.
- Accepted or rejected matches are never rescored.
- Match records show *Scoring method*, *Rule-based score*, *AI similarity* and *AI reasoning*, so staff can see why a pair was suggested.

### 2.3 Desk decision on a match

Status rules are enforced by the *Match Status Transition Guard* business rule:

| From | To | Allowed when |
|---|---|---|
| Suggested | Accepted | The lost report is **Open**, the found item is **Stored**, and neither item already has an accepted match. |
| Suggested | Rejected | Always (a human rejection). |
| Suggested ↔ Superseded | | System only: when another match for one of the items is accepted or undone, or a rescore falls below 30. |
| Accepted | Rejected | Undo, only when no submitted, approved or completed claim exists for the pair. |

Accepting a match sets both items to **Matched**, stamps *Matched on*, and closes other open suggestions for either item as **Superseded**. Undoing it returns the items to Open / Stored and restores those suggestions.

### 2.4 Claim and handover

Enforced by *Claim Validation and Integrity Guard* (`claim-validation.ts`) and *Claim Verification State Change* (`claim-state-change.ts`):

- The claimant is always the signed-in user. Only desk roles may submit a **desk walk-in override** for someone else, and it needs a note.
- A normal claim needs an **accepted match** between the claimant's own lost report and the found item.
- Proof of ownership must be at least 20 characters.
- The found item must be **Stored** or **Matched**.
- Only one submitted or approved claim may exist per found item.
- **No self-approval:** the approver cannot be the claimant or the lost item's reporter.
- Allowed transitions: Submitted → Approved or Rejected; Approved → Completed. Claimant and found item cannot be changed after submission.
- Until a claim is approved, the owner sees only category, colour, area and date of the found item. The photo and storage location stay hidden, so the description cannot be copied as "proof".

| Claim state | Effect |
|---|---|
| Approved | Found item → **Handover pending**; custody *Released*. Event `claim.approved` emails the claimant; flow *Claim Approved Handover* creates a handover task assigned to the approver. |
| Completed | Both items → **Returned** with *Returned on*; custody *Returned*; open handover tasks closed; owner emailed. |
| Rejected | The accepted match → Rejected; lost report → Open (if no other accepted match); found item → Stored; superseded suggestions restored; owner emailed. |

### 2.5 Retention and disposal

- **Daily at 08:00** the flow *Lost & Found - Flag Unclaimed Items for Disposal Review* moves found items that are **Stored**, found more than **60 days** ago and not under an extension, to **Disposal review**.
- The *Found Item Retention Lifecycle Guard* refuses this for items with an active claim or accepted match, stamps *Disposal flagged on* and suggests a method by category: ID cards → college admin office; phones, laptops, wallets → police; books, bags, accessories → donate; anything else → recycle.
- Entering Disposal review fires the event `item.disposal_review` (parm1 = suggested method), which emails the Desk Staff group.
- The flow *Lost & Found - Disposal Approval* asks the **Lost & Found - Desk Staff** group (any one member) to approve.
  - Approved → **Disposed**, *Disposed on* set, custody *Disposed*, open suggestions retracted. Disposed is final.
  - Rejected ("Keep item") → back to **Stored** with *Retention extended until* = today + 30 days (property `retention.extension_days`), custody *Retention extended*.
- Desk staff approve or reject in the Desk console under *Disposal approvals waiting for you*.
- A separate daily flow at 09:00 (*Daily Ageing Found Items Desk Alert*) emails the desk when stored items are older than 30 days.

### 2.6 Self-registration

1. A visitor opens `/lost_found?id=lf_register` (public, no sign-in) and fills in name, email, mobile/WhatsApp number, college ID, department, role (student or staff/desk), a password and privacy consent.
2. The form validates every field, refuses duplicates and limits requests per hour (`registration.max_per_hour`). Optionally only listed email domains are accepted (`registration.allowed_domains`).
3. An **inactive** user account and a Registration Request in **Pending review** are created. The page shows the request number and the sign-in user name (the email). The desk is emailed.
4. The desk approves or rejects in the Desk console.
   - Desk staff may approve students; only Lost & Found admins may approve staff accounts.
   - **Approve:** the account is activated and added to *Lost & Found - Students* (or the desk group for staff). Earlier WhatsApp reports from the same number are linked to the account. The applicant is emailed.
   - **Reject:** a reason is required. The placeholder account stays inactive and its email and phone are cleared; the applicant is emailed at the address from the form.

### 2.7 WhatsApp channel

- Inbound: `POST /api/x_2334487_lost_and/whatsapp/inbound` (Scripted REST API). It is not protected by ServiceNow sign-in; instead every request must carry the shared secret `X-Webhook-Secret` = property `whatsapp.webhook_secret`, otherwise it gets HTTP 401.
- The message is parsed for intent (lost / found) and category with whole-word rules. A message without a clear intent gets a help reply and creates no record. Photos are accepted if they are JPEG, PNG or WebP, at most 5 MB, and the file signature matches.
- Lost reports from a registered number are linked to that user. From an unknown number, the report has no reporter and the reply includes the registration link.
- Found items reported by WhatsApp start in *Awaiting desk drop-off*.
- Duplicate messages (same message ID, or the same text from the same sender within 10 minutes) do not create a second record.
- A follow-up message from the same number within 5 minutes of a report adds details or a photo to that report instead of creating a new one.
- The sender's name and number are stored in `wa_sender_name` / `wa_phone`, readable by desk roles only.
- Outbound messages go through Twilio or a self-hosted OpenWA session (property `whatsapp.provider`). `whatsapp-sync.js` is a small Node bridge for OpenWA: it forwards incoming messages to ServiceNow and relays replies back. It only accepts requests with the `api_key` header, binds to 127.0.0.1 and refuses to start without `BRIDGE_API_KEY`.

## 3. Architecture

| Layer | ServiceNow feature | Source |
|---|---|---|
| Data | 7 custom tables, auditing on, unique indexes on WhatsApp message IDs and lost/found pairs | `src/fluent/tables/` |
| Business logic | 26 business rules (before/after/async) calling TypeScript modules; 2 data policies | `src/fluent/business-rules/`, `src/server/business-rules/`, `src/fluent/data-policies/` |
| Events | 3 registered events: `match.high`, `claim.approved`, `item.disposal_review` | `src/fluent/notifications/events.now.ts`, `src/server/business-rules/events.ts` |
| Service Catalog | Category *Lost & Found* with 2 record producers and date checks | `src/fluent/catalog/`, `src/server/catalog/` |
| Inbound email | Inbound action for subjects starting with `Lost:` | `src/fluent/email/`, `src/server/email/` |
| Knowledge | Knowledge base *Lost & Found Help* with 3 articles, listed on the student portal home | `src/fluent/knowledge/` |
| Testing | ATF test for the core path, plus Node unit tests | `src/fluent/tests/`, `tests/` |
| Automation | 4 Flow Designer flows (claim approved, daily ageing alert, retention review, disposal approval) | `src/fluent/flows/` |
| Integrations | Scripted REST API (WhatsApp inbound), outbound REST to Twilio / OpenWA / AI endpoint | `src/fluent/integrations/`, `src/server/integrations/` |
| Security | 6 roles, 2 groups, 56 ACLs (table and field level), cross-scope privileges | `src/fluent/security/` |
| User interface | Service Portal `/lost_found` with 4 widgets; platform forms, UI policies and an application menu | `src/fluent/service-portal/`, `src/fluent/forms/`, `src/fluent/navigation/` |
| Notifications | 11 email notifications (record- and event-triggered) | `src/fluent/notifications/` |
| Workspace | Next Experience workspace *Lost & Found Desk* (`/x/2334487/lost-found-desk/home`) with desk lists; the desk dashboard is its landing page | `src/fluent/workspaces/` |
| Reporting | 6 native reports; Platform Analytics dashboard *Lost & Found Desk* (3 single scores plus the 6 reports as widgets) | `src/fluent/reports/reports.now.ts`, `src/fluent/dashboards/desk-dashboard.now.ts` |

### 3.1 Tables

| Table | Purpose | Key fields |
|---|---|---|
| `x_2334487_lost_and_lost_item` | Lost report | number, reporter, item_title, category, brand, colour, description, last_seen_location, last_seen_date, state (Open, Matched, Returned, Closed, Withdrawn by reporter), matched_on, returned_on, wa_phone, wa_message_id |
| `x_2334487_lost_and_found_item` | Found item | number, logged_by, item_title, category, brand, colour, description, found_location, found_date, storage_location, state (Awaiting desk drop-off, Stored, Matched, Handover pending, Returned, Closed, Disposal review, Disposed), disposal_method, disposal_flagged_on, disposed_on, retention_extended_until, wa_* |
| `x_2334487_lost_and_match` | Match suggestion | lost_item, found_item, confidence_score, band, score_breakdown, scoring_method, rule_score, ai_score, ai_reason, status (Suggested, Accepted, Rejected, Superseded), reviewed_by, reviewed_on |
| `x_2334487_lost_and_claim` | Ownership claim | number, lost_item, found_item, claimant, proof_of_ownership, verification_state (Submitted, Approved, Rejected, Completed), approver, desk_override, override_reason, reviewed_by, reviewed_on |
| `x_2334487_lost_and_custody_log` | Append-only custody trail | found_item, event (Received, Stored, Released, Returned, Flagged for disposal, Disposed, Retention extended), handled_by, timestamp, notes |
| `x_2334487_lost_and_location` | Campus locations | name, building, campus_zone |
| `x_2334487_lost_and_registration` | Self-registration requests | number, first/last name, email, phone, college_id, department, user_type, state (Pending review, Approved, Rejected), user, consent_given, consent_on, reviewed_by, reviewed_on, rejection_reason, linked_reports |

Categories: ID Card, Laptop, Wallet, Book, Accessory, Phone, Keys, Bag, Other.

The custody log cannot be edited or deleted (*Custody Log Append-Only Guard*), except by a purge when property `retention.purge_enabled` is set to `true` (default `false`). Deleting a lost or found item deletes its match suggestions.

### 3.2 Roles and groups

| Role | Can do |
|---|---|
| `x_2334487_lost_and.student` | Report lost items, hand in found items, claim own matches, withdraw own reports |
| `x_2334487_lost_and.staff` | Desk work: manage found items, match suggestions and claim verification |
| `x_2334487_lost_and.security` | Log found items, see custody logs, handle storage |
| `x_2334487_lost_and.lost_found_admin` | Desk lead: full access to the app's tables |
| `x_2334487_lost_and.admin` | Application administrator: all data, locations and settings |
| `x_2334487_lost_and.auditor` | Read-only access to records and custody logs |

| Group | Use |
|---|---|
| Lost & Found - Students | Students approved through self-registration |
| Lost & Found - Desk Staff | Receives desk emails and approves disposals |

### 3.3 Service Portal (`/lost_found`)

| Page | Widget | Who | What |
|---|---|---|---|
| Home (`x_2334487_lost_and_portal_home`) | `lost-found-portal` | Signed-in users | Students: report lost / found, my reports, my matches, claim. Desk: overview figures, lost reports, found items, match suggestions with score breakdown, custody log, quick hand-in. |
| `lf_register` | `lf-register` | Public | Self-registration form |
| `lf_desk` | `lf-desk` | Desk roles | Key figures, registrations to review, lookup by item number or barcode, confirm drop-off, overdue reviews, disposal queue and approvals |
| `lf_label` | `lf-label` | Desk roles | Printable shelf label with a Code 39 barcode of the item number |

Application menu **Lost and Found**: Lost & Found Portal, Lost Items, Found Items, Match Suggestions, Claims, Custody Log, Locations, Desk Console, Registration Requests, Disposal Review, Found Items for My Group, Claims to Verify (the last two filter on *One of My Groups*).

The student home also lists the *Lost & Found Help* articles, linked to the standard `kb_article` page.

### 3.4 Email notifications

| Notification | Sent to | When |
|---|---|---|
| Match Suggested — Under Desk Review | Reporter of the lost item | Event `match.high`, suggestion still open |
| High-Confidence Match — Desk Review | Desk Staff group | Event `match.high` |
| Match Accepted — Ready to Claim | Reporter of the lost item | A match is accepted |
| Claim Submitted — Desk Verification Needed | Desk Staff group | A claim is submitted |
| Claim Approved — Ready for Pickup | Claimant and the lost item's reporter | Event `claim.approved` |
| Found Item in Disposal Review | Desk Staff group | Event `item.disposal_review` |
| Claim Not Approved | Claimant | Claim rejected |
| Item Returned — Claim Completed | Claimant | Claim completed |
| Registration Received — Desk Review Needed | Desk Staff group | New registration request |
| Registration Approved — Account Active | Applicant | Event `registration.decided`, approved |
| Registration Not Approved | Applicant | Event `registration.decided`, rejected |

Events are fired from the business rules that own the state change: `match.high` from *High Match Alert (event and WhatsApp)* when a suggestion becomes High (parm1 = score); `claim.approved` from *Claim Verification State Change* (parm1 = claimant, parm2 = approver); `item.disposal_review` from the found item lifecycle rule (parm1 = suggested method). The *Claim Approved Handover* flow no longer sends its own email; it only creates the handover task.

Like every ServiceNow notification, these skip the user who caused the event ("Send to event creator" is off).

### 3.5 Reports

Lost reports by state · Found items by category · Found items by location (hot spots) · Staff match decisions by scoring method · Items in disposal review · Registrations by state. Find them under **Reports → View / Run**, search "Lost & Found". The dashboard is under **Platform Analytics → Dashboards**, *Lost & Found Desk*; desk staff can read it, Lost & Found admins can edit it. Its widgets repeat the reports' filters (a widget cannot point at a saved report), so a change to a report's filter must be made in the dashboard file too.

### 3.6 System properties (`x_2334487_lost_and.*`)

| Property | Default | Meaning |
|---|---|---|
| `ai.enabled` | false | Turn the AI re-ranking on |
| `ai.endpoint` | Gemini OpenAI-compatible URL | Chat completions endpoint |
| `ai.model` | gemini-flash-latest | Model name |
| `ai.api_key` | (empty) | API key (keep it secret; never commit it) |
| `ai.weight` | 40 | AI share of the final score, 0–100 |
| `ai.max_candidates` | 8 | Candidates per AI request |
| `ai.min_rule_score` | 15 | Minimum rule score for a candidate to be sent |
| `ai.use_photos` | true | Send item photos (never ID cards) |
| `registration.allowed_domains` | (empty) | Comma-separated allowed email domains; empty allows any |
| `registration.default_country_code` | 91 | Added to 10-digit mobile numbers |
| `registration.max_per_hour` | 30 | Rate limit for registration requests |
| `retention.extension_days` | 30 | Extension when a disposal is not approved |
| `retention.purge_enabled` | false | Allows deleting custody log rows |
| `review.target_hours` | 4 | Target used for "overdue" in the Desk console |
| `whatsapp.provider` | openwa | `openwa` or `twilio` |
| `whatsapp.webhook_secret` | (empty) | Shared secret for the inbound webhook |
| `openwa.*`, `twilio.*` | (empty) | Outbound WhatsApp connection settings |
| `desk_phone_number` | (empty) | Desk number shown in replies |

## 4. Setup and deployment

Requirements: Node.js 20+ (24 used), a ServiceNow PDI, and the SDK credentials for the instance.

```powershell
npm install
```

```powershell
npx now-sdk build
```

```powershell
npm run deploy
```

`npm run deploy` installs what is already in `dist/`; it does **not** build. Always build first.

After the first deploy, follow `DEMO_GUIDE.md` section 2: add desk staff to the group, set up email sending **and an SMTP account**, optionally set the AI key, the webhook secret and the WhatsApp bridge, and change the ageing alert's recipient address in Flow Designer (it is `lostandfound-desk@example.edu` in source).

## 5. Testing

### 5.1 Automated tests

```powershell
npm test
```

`tests/run.mjs` runs each `tests/*.test.ts` file under Node with type stripping. `tests/hooks.mjs` redirects the `@servicenow/glide` imports to `tests/glide-mock.ts`, a small in-memory stand-in for GlideRecord, gs, GlideDateTime, attachments and REST calls. The tests run the **real** files in `src/server/business-rules/`.

| File | Tests | Covers |
|---|---|---|
| `scoring-engine.test.ts` | 10 | Score bands, brand/colour contradictions, synonyms, date conflicts |
| `ai-matcher.test.ts` | 16 | AI off / no key, one batched call, auth header, no personal data in the prompt, returned items excluded, score blending, HTTP 429 and garbage-reply fallback, accepted matches untouched |
| `workflow.test.ts` | 39 | Match transitions incl. superseded/restore, registration guard and decision, WhatsApp report linking, retention lifecycle, disposal method suggestions, photo privacy, the three events and their parameters, the `Lost:` email parser, desk group routing |

Last run (2026-12-07): **65 passed, 0 failed.**

Limits: the mock is not the platform. ACLs, flows, notifications, portal widgets and the WhatsApp handler are not covered by these tests; they were checked on the instance (below) or not at all.

**ATF test** *Lost & Found: lost report to returned custody* (`src/fluent/tests/core-path-test.now.ts`), server steps only:
1. Creates a desk user (Kavya Menon) and a student (Arjun Reddy), a location and a lost report for a black Samsung Galaxy S23.
2. As the desk, logs a matching found item and checks a suggestion with score 50 or more exists, then accepts it.
3. As the student, submits a claim with proof.
4. As the desk, tries to approve with the student as approver: the update must be refused.
5. Approves with the desk user, checks the found item is *Handover pending* and that a *Released* custody entry exists.

ATF needs `sn_atf.runner.enabled = true`. Run it from the test record (**Run Test**) or with `npx now-sdk cicd test run --test-name "Lost & Found: lost report to returned custody"`. Last run on the PDI (2026-12-07): **passed, 15 of 15 steps.** ATF rolls back its records when the test ends, so events it fires are processed after the records are gone and show state *error*; that is expected.

### 5.2 Checked on the instance

See `DEMO_GUIDE.md` section 6 for the full checklist, with the date and result of each item that was actually run. In short:

- **Done:** registration form validation and a successful sign-up; approve and reject from the Desk console (emails created); desk lookup, confirm drop-off, disposal method; disposal approval and "Keep item"; label page with barcode; withdraw lost report; all 10 menu modules open; all 6 reports exist; every portal tab, chip and the match queue.
- **Done (2026-12-07):** both record producers submitted as demo users; the match.high, claim.approved and item.disposal_review events fired and processed, and their emails were generated; desk group routing on found items and claims; the help articles are readable by a student.
- **Not done yet:** signing in as a newly approved student; the student portal view, including the Help list; running the scheduled retention flow itself; real email delivery (needs an SMTP account); the `Lost:` inbound email (needs inbound email reading); the data policies through a web service or import; WhatsApp end to end; AI with a real key and photo; printing and scanning a label.

## 6. Known limits and open points

- **Email delivery needs an SMTP account.** On a PDI, emails are generated (System Mailboxes → Outbound) but not delivered until an SMTP account is configured.
- **The ageing alert recipient** is a placeholder (`lostandfound-desk@example.edu`) and must be changed in Flow Designer.
- **Retention period** (60 days) is set inside the flow, not in a property.
- **Report channel** (portal / quick hand-in / WhatsApp) is partly inferred from description text ("3-Click Quick Hand-In") because there is no `source` field; channel counts on the dashboard can be off if someone types that phrase.
- **Two "time to match" figures:** the portal shows *Report to accepted match* (average to an accepted match); the Desk console shows *Report to first match* (average to the first suggestion). They measure different things on purpose.
- **AI:** free-tier limits are low and the AI can be wrong; staff always decide. Free-tier providers may use submitted data, so use demo data only.
- **Overdue** is a target in hours, not a ServiceNow SLA, because the tables are not task-based.
- **Sign-up link** is reached directly (`?id=lf_register`); the standard login page has no Register link.
- **Virtual Agent** topic is not in the SDK and the plugin is not active on the PDI; `SERVICENOW_MANUAL_STEPS.md` section 1 describes building it by hand.
- **SLAs** are not built; `SLA_DESIGN_NOTE.md` explains why the claim table is not re-parented and proposes a task-based child table.
- **Existing WhatsApp records** created before the privacy fix need `tools/fix-legacy-whatsapp-pii.bg.js` (run in dry-run mode first).
- **Records from before desk routing** have no assignment group. `tools/backfill-desk-assignment.bg.js` sets it (dry run by default). It has not been run.
- **Help article numbers are blank.** The app install writes the articles directly, so the platform never numbers them. The portal links by sys_id, so this only shows in list views.
- **Inbound email** needs **System Properties → Email Properties → Email receiving** on, plus an inbound mailbox. Only users with the student role (desk roles include it) can create reports by email; the sender's email must match their account.
- **Data policies** apply to web service and import writes. On forms, the existing UI policies do the same job, so the data policies do not run in the browser.
- **Desk notifications skip the person who caused them.** If `admin` is the only desk member and also triggers the change, no desk email is created. Add the real desk staff to the group.

## 7. Repository layout

```
src/fluent/            Fluent metadata: tables, rules, flows, ACLs, portal, notifications, reports
src/server/            TypeScript logic used by business rules and the REST API
tests/                 Node tests with a Glide mock
tools/                 One-off background scripts (legacy PII cleanup, desk group backfill)
whatsapp-sync.js       OpenWA ⇄ ServiceNow bridge (runs on a local machine)
DEMO_GUIDE.md          Setup, demo script, instance checklist
AUDIT_REPORT.md        Self-audit and fix status
```

## 8. Platform features: status

Branch `feat/servicenow-native`. Day 1 deployed to the PDI on 2026-12-07, the dashboard on 2026-12-09.

| Feature | In code or manual | How tested | Status |
|---|---|---|---|
| Service Catalog category and 2 record producers | Code | Unit tests for the producer scripts; both producers submitted on the PDI as a student and a desk user | Works |
| ATF core-path test | Code | Run on the PDI with `now-sdk cicd test run` | Passed, 15 of 15 steps |
| Events `match.high`, `claim.approved`, `item.disposal_review` and event-driven emails | Code | Unit tests; each event fired and processed on the PDI, emails generated (not delivered: no SMTP account) | Works; delivery untested |
| Inbound email `Lost: <item>` | Code | Unit tests for the parser | Not run on the PDI: email receiving is off |
| Assignment to Desk Staff | Code | Unit tests; checked on 2 found items and 1 claim on the PDI | Works; backfill script not run |
| Data policies (claim approver, returned item storage) | Code | Installed and active on the PDI | Not exercised: they only apply to web service and import writes |
| Knowledge base *Lost & Found Help* | Code | Installed on the PDI; a student can read all 3 articles | Works; portal list not viewed as a student; article numbers blank |
| Roles on the portal (student, staff, security) | Code | Checked 2026-12-09 by impersonation. Student: own reports, matches and claims only; found item by chat waits for drop-off; desk console and workspace refused. Staff: opens on match suggestions; found item by chat goes into custody. Security: opens on desk overview, no match suggestions. A full lost-report, found-item, match (100, High), claim, approve and handover run as student and staff ended with custody log Received, Stored, Released, Returned. Staff cannot open the Desk workspace (Access Denied) | Works; workspace needs canvas_user for staff |
| Report by chat (portal home) | Code | Deployed 2026-12-09. On the PDI as admin a full lost-item chat filed LOST0001055 with title, category, brand, colour, location, description, reporter and state open, and "about an hour ago" stored one hour before creation. No console errors. Two bugs found on the instance and fixed: times read in the wrong zone for users without a time zone (now sent as epoch milliseconds, also by the report form), and an Angular infinite digest from rebuilding the questions on every check. The found-item path, the date picker and a student login were not tried on the instance | Works (lost path, admin) |
| Dashboard *Lost & Found Desk* (Platform Analytics) | Code | Deployed 2026-12-09 and opened in the browser: the three single scores matched list counts (28, 3, 3) and all 6 report widgets rendered | Works |
| Workspace *Lost & Found Desk* (Next Experience) | Code | Deployed 2026-12-09; opens at `/x/2334487/lost-found-desk/home` with the desk dashboard (single scores, charts, disposal list) as its home page. The earlier "Page not found" came from using the `/now/` address. The left-hand desk lists were not opened | Works (home page); lists not checked |
| Virtual Agent topic *Report a lost item* | Manual (`SERVICENOW_MANUAL_STEPS.md`) | Not built: no SDK API, plugin inactive on the PDI | Not done |
| AI matcher on the Generative AI Controller | Documented (`NOW_ASSIST_NOTE.md`) | Controller not installed on the PDI, so no code change | Not done, by design |
| SLAs for claims | Documented (`SLA_DESIGN_NOTE.md`) | Design only | Not done, by design |

Presentation lines:
- **Service Catalog:** students can report a lost item or hand one in from the standard Service Catalog, and the record goes through the same matching and checks as the portal.
- **ATF:** one automated platform test walks the whole path, from lost report to released custody, including a blocked self-approval.
- **Events:** the app fires named events for high matches, claim approvals and disposal reviews, and the emails hang off those events, not off field changes.
- **Inbound email:** an email with the subject "Lost: black Samsung phone" becomes a lost report for the sender.
- **Assignment:** every new found item and claim lands in the Desk Staff group's queue, with "My Group" lists in the menu.
- **Data policies:** the approver and returned-item rules hold for imports and integrations too, not only on forms.
- **Report by chat:** a student or staff member can report a lost or found item by answering one question at a time in a chat panel on the portal.
- **Dashboard:** one Platform Analytics page shows the desk what is waiting (open lost reports, claims to verify, claims waiting over two days) above the six reports.
- **Workspace:** desk staff get one Next Experience workspace with their queues (drop-offs, storage, matches to review, claims to verify, handovers) and the dashboard as its home page.
- **Virtual Agent:** a chat topic for reporting a lost item is specified step by step, ready to build once the plugin is switched on.
- **Now Assist:** the AI matcher can move to the Generative AI Controller by changing one function, so the API key leaves the app.
- **SLAs:** claim verification gets real SLAs through a new task-based table, without touching existing claim data.
- **Knowledge:** three short help articles answer how to report, hand in and claim, and the portal links to them.
