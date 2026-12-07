# Lost & Found with AI Matching: Technical Audit Report

**Application:** `x_2334487_lost_and` ("Lost and Found with AI Matching"), ServiceNow SDK (Fluent) 4.14.2
**Source audited:** `C:\Users\sudar\Desktop\lost`, branch `fix/audit-hardening` @ `5d67f0d` (clean)
**Reference:** KPMG idea submission PDF (Team HackNow squad, problem statement 15)
**Audit date:** 2026-12-06
**Mode:** Read-only. No application files were changed.

---

## P0 fix status (2026-12-06, on `fix/audit-hardening`)

| Issue | Status | Verified how |
|---|---|---|
| LF-01 Bridge relay | Fixed: `api_key` header required (constant-time compare), binds to 127.0.0.1, `/health` returns `{ok:true}` only, refuses to start without `BRIDGE_API_KEY` | EXEC: bridge started locally; no key / wrong key gives 401, right key is forwarded |
| LF-02 Integration URL leak | Fixed: `integrationStatus` admin-only, URL never sent | CODE + build |
| LF-03 Finder PII | Fixed for new records: sender name/phone stored in `wa_sender_name`/`wa_phone` with desk-only field read ACLs (also `logged_by`, `wa_message_id`); owner views sanitised. Existing records need `tools/fix-legacy-whatsapp-pii.bg.js` (manual, dry-run first) | EXEC: sanitiser test; build |
| LF-04 Match transitions | Fixed: `Match Status Transition Guard` (before) + `Reset Items When Match Is Un-accepted` (after) BRs; portal validates input | EXEC: 13/13 guard scenarios with mocked records |
| LF-05 Auditing | Fixed: `audit: true` on lost_item, found_item, match, claim, location | Build output `<audit>true</audit>` |
| LF-06 Proof copying | Fixed: owner sees category/colour/area/date only until claim approved; found-item record and photo ACLs now require an approved claim; proof ≥ 20 chars enforced in portal and claim BR | CODE + build |
| LF-07 Custody intake | Fixed: new Found state `pending_dropoff`; non-desk and WhatsApp finds start there; desk "Confirm received at desk" action writes custody with the desk user; accept/claim require Stored | CODE + build; guard tests cover accept on pending |
| LF-08 WhatsApp parsing | Fixed: whole-word intent/category rules; no intent gives a help reply and no record | EXEC: 12/13 sample messages as expected (1 ambiguous: "side bag with notes inside" gives Book) |

**Still required on the instance:** deploy, set the bridge key, and run the §9 instance test cases (TC-R02–R04, TC-S01–S06, TC-F01, TC-C04).

## Second fix round (2026-12-06): P1 items, registration, retention, desk console

Status per issue is in the register (§13). New features and the setup/demo/test checklist are in `DEMO_GUIDE.md`.
Executed locally with mocked platform APIs: 10/10 scoring tests, 16/16 AI tests, 29/29 tests for superseded/restore, registration, retention lifecycle and photo privacy; Code 39 barcode patterns checked against the reference table; `now-sdk build` succeeds. **Nothing in this round has run on the instance yet.**

## Third review (2026-12-07)

| Item | Status |
|---|---|
| A10 hard-coded values | Fixed: the WhatsApp follow-up reply builds the portal link from `glide.servlet.uri`; the ageing alert recipient is now a placeholder (`lostandfound-desk@example.edu`) to change in Flow Designer |
| Metric labels | The portal KPI is now "Report to accepted match"; the Desk console keeps "Report to first match" (first suggestion). They measure different things |
| Tests in repo | `npm test` runs the real `src/server/business-rules` files against a Glide mock: 56 passed, 0 failed |
| Workflow review | Claim, match, found-item lifecycle and retention rules re-read against the intended workflow; no logic defects found |
| Still open | A6 (report channel inferred from text); email delivery needs an SMTP account on the instance |

## P1 LF-09 status: AI step implemented (option A, free tier)

| Item | Detail |
|---|---|
| What | Optional AI re-ranking after the rule-based engine. Async business rules on lost/found insert and attribute change send the item plus up to 8 same-category candidates (rule score ≥ 15) to an LLM in **one** call, then blend: `final = rule × 0.6 + AI × 0.4` (weight configurable). |
| Provider | Any OpenAI-compatible chat endpoint. Default: Google Gemini API free tier (`gemini-flash-latest`); Groq also works. Properties `x_2334487_lost_and.ai.*`; **off by default**. |
| Fallback | AI disabled, key missing, HTTP error/timeout (25 s) or unparseable reply leaves the rule-based suggestions unchanged and logs a warning. Accepted/rejected matches are never rescored. |
| Privacy | Only title, category, brand, colour, sanitised description (WhatsApp header, phones, emails stripped), location name and date are sent. No names, phones or user IDs. Free-tier providers may use submitted data to improve their models; this is acceptable for demo data only. |
| Transparency | Match records get `scoring_method`, `rule_score`, `ai_score`, `ai_reasoning`; the portal match inspector shows the AI score and reason. Staff still accept or reject. |
| Side fix | Async WhatsApp high-match alert now fires on `band CHANGES TO high` only, so rescoring does not resend it. |
| Verified | EXEC: 16/16 mocked tests (disabled, no key, batching, auth header, PII not in prompt, returned items excluded, blended insert, HTTP 429 fallback, garbage reply, accepted untouched, AI disagreement lowers score, found-side direction, parser bounds, sanitiser, prompt-injection note); `now-sdk build` succeeds. **Not yet run against a real model or on the instance.** |

---

## 0. Scope, evidence and limits (read first)

| Evidence level | Meaning |
|---|---|
| **CODE** | Verified by reading the source in `src/` and the built update set in `dist/app/update/` |
| **EXEC** | Actually executed. Only the **scoring engine** was executed: the real `scoring-engine.ts`, run under Node 24 with mocked Glide classes |
| **INSTANCE-NEEDED** | Cannot be confirmed without access to the live instance (dev502183). Treated as a risk, **not** as a confirmed defect or a pass |

**Not inspected (no access):** live instance data, the actual `sys_properties` values on the instance, Flow execution history, email logs, `syslog`, instance plugins (Explicit Roles, Now Assist), and real rendering in a browser. **No test in §9 is marked "Pass" unless it was executed.**

**Inventory of what actually exists (from `dist/app/update`):** 6 tables, 6 roles, 49 ACLs, 13 business rules, 2 Flow Designer flows, 3 email notifications, 2 UI policies, 7 modules, 1 Service Portal (1 page, 1 widget), 1 Scripted REST API, 12 system properties, demo data (12 locations, 59 records).

**Does NOT exist (searched):** Script Includes, Client Scripts, UI Actions, Workspace / UI Builder pages, Employee Center content, Reports/Dashboards (`sys_report`, PA), Now Assist / Generative AI configuration, subflows, Virtual Agent topics, scheduled retention jobs, cross-scope privilege records.

---

## 1. Overall application health

**Verdict: good for a demo, NOT ready for production.**

The core lifecycle runs end to end: report, then rule-based match, then human accept, then claim, then approve, then complete. There is real defensive work in place: a claim state machine, self-approval guards, an immutable custody log, unique indexes, and webhook secret checks. But the audit found:

- **1 Critical, 7 High** security, privacy and integrity issues (P0).
- The **"AI" is entirely rule-based**. No Generative AI or Now Assist exists, even though the PDF, UI text and WhatsApp replies say "AI".
- Several **promised platform components are missing**: Workspace, UI Builder / Employee Center, Reports & Dashboards, UI Actions, and a decoupled Script Include matching service.
- **Table auditing is disabled on every table.** This weakens the "complete audit trail" claim.
- The matching algorithm produces **HIGH-confidence alerts for items with a different brand or a different colour** (verified by execution).

| Area | Rating |
|---|---|
| Architecture | Fair |
| Workflow correctness | Fair to poor (state edge cases) |
| Security / privacy | Poor (1 critical, several high) |
| Data integrity | Fair |
| Matching quality | Fair (rule-based only) |
| Flow Designer | Minimal |
| Production readiness | Not ready |

---

## 2. Architecture review

### 2.1 Data model (CODE)

```
Location (name, building, campus_zone)
   ↑ reference                    ↑ reference
Lost Item ──┐                 ┌── Found Item ──→ Custody Log (append-only)
 (reporter) │                 │   (logged_by)
            ↓                 ↓
          Match Suggestion (lost_item, found_item, score, band, status)   unique(lost_item, found_item)
            ⋮ (no reference)
          Claim (lost_item?, found_item*, claimant, proof, verification_state, approver)
            ⋮ (no reference)
          Handover task  → base `task` table, linked only by short_description text "Handover: CLMxxxx"
```

| # | Finding | Evidence |
|---|---|---|
| A1 | **Claim has no reference to the Match Suggestion it is based on.** The link is inferred from (lost_item, found_item) pairs, so the chain Lost → Match → Claim is not referentially enforced. | `tables/claim.now.ts` |
| A2 | **Handover task is created on the base `task` table** with no `parent` or reference to the claim. It is found and closed by string match on `short_description`. Inserting directly into `task` is discouraged, and it needs cross-scope privileges from a scoped app; none are packaged. | `flows/claim-approved-flow.now.ts:22-28`, `claim-state-change.ts:383-398` |
| A3 | **No photo/image field.** Photos are loose `sys_attachment` rows; the "first image attachment" is treated as the item photo. | widget `server_script.js:321-351` |
| A4 | `number` fields have **no unique constraint**, and demo data occupies numbers the auto-number counter will generate (see D5). | `tables/*.now.ts`, `demo-data/sample-items.now.ts` |
| A5 | Lost and Found tables duplicate ~10 identical columns (title, category choices, brand, colour, description, location, date, wa_*, matched_on, returned_on). The category choice list is defined twice and can drift. Acceptable for a hackathon; a shared base table or a shared choice list is the clean design. | `lost-item.now.ts`, `found-item.now.ts` |
| A6 | Report source (web / quick hand-in / WhatsApp) is **inferred by searching description text** (`'3-Click Quick Hand-In'`, `'Received via WhatsApp'`). There is no `source` field. Dashboard channel counts break if a user types those phrases. | `server_script.js:364-373, 880-882` |
| A7 | **Matching logic lives in a TS module bundled into business rules, not a Script Include.** Flows, UI Actions or a future AI step cannot call it, which contradicts the "decoupled, replaceable AI service" claim. | `server/business-rules/scoring-engine.ts` |
| A8 | **The whole portal is one 1,077-line server script + 1,263-line template.** It contains all role logic, all actions and all dashboard metrics. That is hard to test or maintain; logic should move to Script Includes. | `sp-widget/lost-found-portal/*` |
| A9 | All tables: `accessibleFrom: 'public'`, `actions.read: true`, `allowWebServiceAccess: true`. Any other scoped app's server script can read all PII rows (see S-13). | `tables/*.now.ts`, commit `5d67f0d` |
| A10 | Hard-coded environment values: `https://dev502183.service-now.com/lost_found` (webhook replies) and `lostandfound-desk@ramachandra.edu.in` (ageing flow). They break on promotion to another instance. | `whatsapp-webhook-handler.ts:479,587`, `daily-ageing-alert-flow.now.ts:47` |
| A11 | Naming: module hint says "AI match suggestions", messages say "AI match engine notified" / "AI matching active", but there is no AI. Roles `admin` vs `lost_found_admin` overlap confusingly (both "full access"). | `app-menu.now.ts:117`, `server_script.js:124`, webhook `:615` |

### 2.2 Component review

| Component | Count | Notes |
|---|---|---|
| Business rules | 13 | Logic is reasonable. Scoring runs **synchronously** in the user's insert transaction (perf, §10). No BR enforces Lost/Found state transitions. |
| Client scripts | 0 | Forms have no client validation (e.g. date in future, category-specific fields). |
| Script includes | 0 | See A7/A8. |
| UI policies | 2 | Trivial. Nothing locks Lost Item fields after match, Claim proof after submission, etc. |
| UI actions | 0 | **No Accept/Reject Match, Approve/Reject/Complete Claim buttons in the classic UI.** Reviewers must hand-edit the `status` choice. |
| ACLs | 49 | Detailed (see §4). Mostly correct record/field write ACLs. Some gaps. |
| Flows | 2 | ClaimApproved, DailyAgeing. No subflows, no error handling (see §7). |
| Notifications | 3 | No desk-facing notifications (see G). |
| Portal | 1 widget | Service Portal (AngularJS), **not** UI Builder / Employee Center as stated in the PDF. |
| Workspace | 0 | Not built; promised in PDF. |
| Integrations | Scripted REST (inbound WhatsApp), RESTMessageV2 (Open-WA / Twilio outbound), external Node bridge `whatsapp-sync.js` | See S-1. |

---

## 3. Workflow review

### A. Report Lost Item

| | |
|---|---|
| **Expected** | Validated submission, duplicate detection, photo, sane dates/location, `open` state, owner can edit/cancel appropriately. |
| **Actual** | Portal `report_lost` action (`server_script.js:130-153`) inserts with **GlideRecord** (bypasses ACLs). Server checks only title, location and date are non-empty. State forced to `open`, reporter forced to the current user (good). Photo attached via `GlideSysAttachment.writeBase64`. |
| **Problems** | (1) `category` not validated against the choice list; any string is stored. (2) `last_seen_location` not validated as an existing Location sys_id, so broken references are possible. (3) **No future-date or "too old" check.** (4) **No duplicate detection** (only a client `isSubmitting` flag). (5) `item_title` length and `description` (4000) not enforced server-side. (6) Date stored with `setValue()` from an HTML `datetime-local` (local time) into a GlideDateTime (stored as UTC), so the time may shift by the user's TZ offset (+5:30 IST): **INSTANCE-NEEDED**. (7) **Reporter cannot cancel/withdraw**: the `state` field write ACL excludes students and there is no portal UI. (8) **Reporter can still edit category/brand/colour/description after the item is matched or returned** (`acl_lost_item_write` has no state condition), so a claimant can tailor the report to the found item. (9) `closed` state is never set by anything. |
| **Missing conditions** | Date ≤ now; date ≥ now − N days; valid category; valid location; per-user rate limit; duplicate check (same reporter + category + 24 h). |
| **Fix** | Move portal inserts to a Script Include using `GlideRecordSecure` + explicit validation. Use `setDisplayValue()` for local datetimes. Add a "Withdraw report" action (open → closed) for the reporter. Lock matching fields once `state != open` (write ACL condition or before BR). |

### B. Report Found Item

| | |
|---|---|
| **Expected** | Authorized users register found property; desk confirms physical custody; storage recorded; protected from tampering. |
| **Actual** | Three channels: detailed form (`log_found`), 3-click quick hand-in (`quick_handin`) and WhatsApp webhook. **All three set `state=stored` immediately.** After-insert BR writes custody "Received" (+ "Stored") with `handled_by = current user`. |
| **Problems** | (1) **Students (and WhatsApp senders) put items into "Stored in desk custody" with a free-text storage location they type themselves.** Default is `'Lost and Found Office'`. The custody log then claims the student received and stored it. **The chain of custody is not real** until desk staff physically receive the item. (2) Category not validated; quick hand-in builds the title from the client-supplied `category_title`. (3) Found date is optional in quick hand-in and WhatsApp, so the 10 date points are lost and the ageing flow falls back to `sys_created_on`. (4) Protection from modification: **OK.** Write is limited to staff/security/admins (`acl_found_item_write`), and `logged_by`/`number`/timestamps have field ACLs. But security/staff may set `state` to any value (e.g. `returned`) with no claim, because there is no state machine BR. |
| **Fix** | Add state `pending_dropoff` (or `reported`) for student/WhatsApp-sourced finds. Only desk roles transition to `stored`, which writes the custody "Received by desk" with the desk user. Validate category/location. Make found_date mandatory server-side. Add a before-update BR enforcing allowed Found Item transitions. |

### C. AI Matching Workflow

| | |
|---|---|
| **Expected** | Automatic, bidirectional, multi-attribute, bounded score, deduped, excludes closed items, explainable, AI with fallback. |
| **Actual** | After-insert/after-update BRs call `scoreFoundAgainstOpenLost` / `scoreLostAgainstStoredFound`. Candidates: **same category only**, opposite item in `open`/`stored`. Weights: description 30 (Dice), category 20, brand 15, colour 15, location 10, date 10. Threshold 30. Upsert into `match` with unique index (lost, found); never overwrites accepted/rejected. |
| **What works** | ✔ Automatic on insert. ✔ Both directions. ✔ Duplicate pairs prevented (unique index + upsert). ✔ Returned/closed items excluded **as new candidates**. ✔ Score is bounded 0–100 (max 20+15+15+10+10+30 = 100; EXEC). ✔ Breakdown JSON stored and shown in the review screen. |
| **Problems** | (1) **No Generative AI anywhere.** "Fallback when AI unavailable" is moot; there is only the fallback. (2) **A brand mismatch or colour mismatch still scores 85 = HIGH**, which sends the owner a "Good news" email and a WhatsApp alert (EXEC, cases 2/3). (3) **One-side-blank bonus (5 + 5) creates suggestions with zero real evidence**: category alone + one side missing brand/colour = 30, which gets suggested (EXEC, case 6). (4) **Date uses an absolute difference.** An item found 2 days *before* it was lost scores 7/10 (EXEC, case 10: 97 HIGH). (5) Brand/colour use exact string equality: "HP" vs "H.P." and "black" vs "matte black" score 0 (EXEC, cases 8/9). (6) No stop-word removal, stemming or synonyms; WhatsApp boilerplate ("Received via WhatsApp from … Full Message") is part of the description and pollutes tokens (EXEC, case 11: a genuine WhatsApp match scores only 36 LOW). (7) **Category is a hard filter**, so a mis-categorised item is never matched. Combined with the WhatsApp category bug (S-8), this hides real matches. (8) Rescore triggers exclude `description` and `item_title` changes. (9) **Stale suggestions are never retracted:** if a rescore falls below 30 the old row keeps its old score; if an item becomes returned via desk override or a manual state change, its suggestions stay `suggested`. (10) Explanations are numbers only (no "matched words: hp, sticker, lid"). |
| **Fix** | See §6 and the correction plan (LF-09, LF-10, LF-12). |

### D. Match Review Workflow

| | |
|---|---|
| **Expected** | Ranked list, accept/reject with recorded decision, rejected never reappear, guard against wrong approval. |
| **Actual** | Widget "Matches" tab lists the top 50 by confidence (`server_script.js:476-478`). Accept/reject via `update_match_status`. `MatchReviewStamp` BR sets reviewed_by/on. `MatchSuggestionAccepted` BR marks both items `matched` and **auto-rejects all other `suggested` rows for either item**. |
| **What works** | ✔ Ranked by score. ✔ Decision recorded (reviewer + time). ✔ Rejected pair never regenerated (upsert skips rejected). |
| **Problems** | (1) **`update_match_status` accepts any `status` string and any transition** (`server_script.js:248-251`). A staff user can re-accept a rejected (or auto-rejected) match, creating **two accepted matches for one found item**, both owners then see the photo and details. They can also set `status='foo'`. (2) **Un-accepting** (accepted → rejected) does not reset Lost/Found items, so both stay `matched` forever and are excluded from all future matching. (3) **Accepting a match whose found item is already `handover_pending`/`returned` sets it back to `matched`** (`match-accepted.ts:672-679` has no state guard). (4) **Auto-rejected rows are stamped as reviewed by the human who accepted the other match**, so the audit says a person rejected them. (5) If the subsequent claim is rejected, those auto-rejected suggestions are **never restored** and no rescore runs. Valid alternatives are permanently lost. (6) **No confirmation step** on Accept (one click). The classic UI has no UI Action; reviewers hand-edit a choice field. (7) Top-50 hard limit with no paging. |
| **Fix** | Server-side transition guard (only `suggested → accepted|rejected`; `accepted → rejected` only via "Undo" which also resets items). Check that both items are still `open`/`stored` before accepting. Mark auto-rejections with a distinct status (`superseded`) or `reviewed_by = system` and restore them on claim rejection. Add UI Actions with a confirm dialog. |

### E. Claim and Ownership Verification

| | |
|---|---|
| **Expected** | Only the real owner can claim; proof collected and protected; staff decide; everything recorded. |
| **Actual** | `ClaimValidationGuard` (before BR) enforces: claimant = current user; new claims start `submitted`; found item `stored|matched`; non-override claims need `lost_item.reporter == claimant` **and** an accepted match; one active claim per found item; transitions `submitted→approved|rejected`, `approved→completed`; approver ≠ claimant/reporter; stamps reviewed_by/on. **This part is well built.** |
| **Problems** | (1) **The verification is weakened by design.** Once a match is accepted, the owner's "My matches" card shows the found item's **full description, brand, colour, location, date and photo** (`server_script.js:611-640`). Only then do they type the "proof of ownership", so a dishonest claimant can paraphrase what they were shown. (2) `proof_of_ownership` emptiness is checked **only client-side** (`client_script.js:483`). Dictionary `mandatory` is not enforced for server-side GlideRecord inserts, so an empty proof is possible through a direct `c.server.get`. (3) **Desk walk-in override stores the *staff member* as claimant** (`server_script.js:223`). The real recipient's identity is never captured, notifications go to staff, and the custody note uses event `stored` instead of a dedicated event (`claim-state-change.ts:317`). (4) After submission, staff can edit `proof_of_ownership`, `lost_item`, `override_reason`, and **with auditing off (S-5) nobody can tell**. (5) The one-active-claim check is check-then-insert (race; two simultaneous submissions can both pass). (6) Validation error messages expose sys_ids of the reporter/claimant to the user (`claim-validation.ts:522,532`). (7) The rejection path forces Found Item → `stored` even for an override claim on an item that has someone else's accepted match. |
| **Can someone claim another person's property?** | Not directly: they need an accepted match on a lost report they filed. **Indirectly, yes:** file a plausible lost report for a common item, wait for staff to accept a high-scoring match (brand/colour mismatches still score HIGH), read the revealed details, then write matching "proof". |
| **Fix** | Show only masked attributes until the claim is approved. Require proof questions on hidden attributes (serial no., contents, lock-screen). Server-side proof length check. Add `recipient_name`/`recipient_user`/`id_verified` fields for walk-ins. Enable auditing. Generic error messages. |

### F. Handover Workflow

| | |
|---|---|
| **Expected** | Task after approval; recipient verified; date and staff recorded; custody updated; item status correct; controlled reopen. |
| **Actual** | Approval: BR sets Found Item `handover_pending`, custody "released"; flow creates a `task` "Handover: CLMxxxx" assigned to the approver and sends an email. Complete: BR sets both items `returned` + `returned_on`, custody "returned", closes tasks found by short_description. |
| **Problems** | (1) **Recipient verification is not recorded.** No "ID checked", receiver name, receiver signature or photo; the task description just says "Verify student ID". (2) **Completing a claim overwrites `approver` with the completing user** (`server_script.js:269-271`), so the original approver is lost (and no audit history). (3) Flow trigger `condition: 'verification_state=approved'` with `trigger_strategy: 'unique_changes'` fires on **any later update while the claim stays approved**, which can create duplicate handover tasks and emails. Should be "changes to approved" / run once. (4) Handover task is linked only by text. Closing uses a cross-scope update to `task` inside try/catch, so it can **fail silently** (INSTANCE-NEEDED). (5) Completion does not require the handover task to be done; the claim "Complete" button bypasses the task entirely. (6) **No reopen path.** Lost `closed` is unused, and nothing handles a wrong handover (e.g. a dispute after return). (7) Lost item is not updated on approval (stays `matched`, no `handover_pending` equivalent). |
| **Fix** | Add handover fields on Claim (or a dedicated `handover` table referencing claim) with mandatory `id_verified`, `received_by_name`, `handed_over_by`, `handed_over_on`. Create the task on a scoped table extending `task` with a claim reference. Change the flow trigger. Completion requires the handover record. Add a controlled "Reopen / dispute" action for admins only, with a reason. |

### G. Notifications

| Stage | Email | WhatsApp | Correct? |
|---|---|---|---|
| High match suggested (insert) | ✔ to `lost_item.reporter` | ✔ async BR | ⚠ Sent **before human review**, including brand/colour-mismatch "HIGH" matches |
| Match promoted to HIGH by rescore (update) | ✘ (email is insert-only) | ✔ | Inconsistent |
| Match accepted | ✔ | ✘ | OK |
| Claim approved | ✔ via flow, to claimant + reporter; includes storage location | ✔ | OK (storage location appropriate after approval). Duplicate risk (F-3) |
| Claim rejected | ✘ | ✔ | Missing email |
| Claim completed | ✘ | ✔ | Missing email |
| New claim submitted → desk | ✘ | ✘ | **Missing**: desk is never told a claim is waiting |
| New high match → desk | ✘ | ✘ | **Missing** |
| Ageing > 30 days → desk | ✔ daily flow to hard-coded address | ✘ | OK but hard-coded |

Other problems: (1) For WhatsApp lost reports with an unknown phone, `reporter` falls back to the REST transaction user (likely **guest**), so emails go to guest (INSTANCE-NEEDED). (2) Desk-override claims send the claimant notifications to the **staff member** (E-3). (3) Phone numbers are written to system logs on every send (`twilio-service.ts:118,182`). (4) Duplicate WhatsApp prevention for matches depends on the `previous.band` check, which is OK; the claim flow can duplicate (F-3).

---

## 4. Security vulnerabilities

| ID | Severity | Component | Issue | Impact | Fix |
|---|---|---|---|---|---|
| **S-1** | **Critical** | `whatsapp-sync.js:341-388` (outbound bridge, port 8080, exposed via ngrok as `openwa.api_url`) | `POST /sendText` and `/api/messages/sendText` **accept any request with no authentication** and forward it to the college's WhatsApp session. `GET /health` returns the session id. | Anyone who learns the URL can send **arbitrary WhatsApp messages from the college desk number to any phone** (phishing, spam; the number gets banned). | Require a shared secret / HMAC header on the bridge (ServiceNow already supports `api_key`; verify it in the bridge), bind to localhost or allow-list ServiceNow IPs, remove sessionId from `/health`. |
| **S-2** | **High** | `server_script.js:1051-1058` | `data.integrationStatus` (including **`openwaUrl`**, provider, enabled flags) is computed and sent to **every** portal user, students included. The template does not render the URL, but it is in the JSON payload (browser dev tools). | Directly discloses the S-1 endpoint to every student. | Compute integrationStatus only when `roleProfile.isAdmin`; never send the URL to the client. |
| **S-3** | **High** | `whatsapp-webhook-handler.ts:598,631`; `server_script.js:615`; `acl_found_item_read` | Webhook writes **finder's name + phone number** into the Found Item `description`. The widget strips only `[WA_ID:…]` tags, so the **matched owner sees the finder's name and phone**. The found-item read ACL gives the matched owner the whole record, including `wa_phone` and `logged_by` (no field ACLs). | Finder PII disclosed to a third party; harassment risk. | Store sender name/phone only in dedicated fields; add field read ACLs on `wa_phone`, `logged_by`, `description` for non-desk roles; show the owner a curated description. |
| **S-4** | **High** | `server_script.js:243-256`; `match-accepted.ts` | No validation of `status` value or transition; no item-state checks on accept. | Multiple accepted matches per found item, leaking photos/details to the wrong person; items stuck `matched`; returned items flipped back to `matched`. | See D-fix. |
| **S-5** | **High** | All 6 tables (`<audit>false</audit>` in dictionary) | **Table auditing disabled.** There is no field-change history for claims, proofs, approver, item state or match status. | Claims/proof/approver/state can be altered without trace; disputes can't be resolved. Contradicts the PDF's "audit log" feature. | Set `audit: true` on lost_item, found_item, match, claim (and location). |
| **S-6** | **High** | Ownership flow (E-1) | Owner sees full found-item details before writing proof. | Ownership verification can be gamed. | Mask until approval; secret-attribute challenge. |
| **S-7** | **High** | Found-item creation (B-1) | Non-desk users create items directly in "stored" custody with a self-declared storage location; the custody log records them as handler. | Custody/audit trail is unreliable; items "in custody" may not be at the desk. | `pending_dropoff` state; desk confirms. |
| **S-8** | **High** (integrity) | `whatsapp-webhook-handler.ts:505-511, 523-539, 621` | (a) Any message that is neither "lost" nor "found" (e.g. "hi", "thanks", "where is the desk?") from a sender with no record in the last 5 min **creates a Found Item in Stored custody**. (b) Category detection uses substrings: `'id'` matches *inside, did, side, video*; `'key'` matches *monkey/turkey*; `'hp'` matches any word containing "hp"; `'notes'` matches *keynotes*. Because the `id` check runs first, "I found a bag inside the library" becomes an **ID Card**. Mis-categorised items are never matched (category hard filter). | Phantom custody records, polluted dashboards, missed matches. | Require an explicit lost/found intent, otherwise reply with the template and create nothing. Use word-boundary regexes. |
| S-9 | Medium | `whatsapp-webhook-handler.ts:212-234, 595` | WhatsApp sender is mapped to a `sys_user` by **last 10 digits ENDSWITH** on mobile/phone, with no verification. The first match wins. | Lost reports attributed to the wrong user, who then gets claim rights over them. | Exact E.164 match on a verified field; else leave reporter empty and use desk override. |
| S-10 | Medium | `whatsapp-api.now.ts` (`requires_authentication=false`) | Webhook auth relies solely on a shared secret header; rate-limit counts *created records* not requests and **fails open** on error (`:58-61`); errors return `ex.message`. The route has `requires_snc_internal_role=true` with no auth, so whether it works at all depends on the Explicit Roles plugin (INSTANCE-NEEDED). | Secret leakage means full write access; DoS via non-creating requests. | Use a dedicated integration user + Basic/OAuth, or HMAC signature with timestamp. Request-level throttling. Generic error body. |
| S-11 | Medium | Portal `report_lost` + masked suggestions (`server_script.js:593-610`) | A student can create unlimited lost reports (no rate limit) and read masked suggestions showing **category, colour, building and found date** of stored items. With the one-side-blank bonus, almost any same-category item scores ≥ 30. | Enumeration of what is in storage (laptops, phones, ID cards) for targeted false claims. | Rate-limit reports; show students only "a possible match is under review" (no attributes) until accepted; raise the threshold for student visibility (e.g. ≥ 50). |
| S-12 | Medium | All portal writes use `GlideRecord` | ACLs are bypassed for every portal insert/update; security depends entirely on hand-written role checks in the widget. | Any future logic bug becomes a privilege bypass. | Use `GlideRecordSecure` for writes, or a Script Include that re-checks with `canCreate()`/`canWrite()`. |
| S-13 | Medium | `tables/*.now.ts` (`accessibleFrom:'public'`, `actions.read:true`) | Other application scopes can read all records server-side. | PII exposure to unrelated apps. | Restrict to "This application scope only" unless a concrete consumer needs it; grant via cross-scope privilege instead. |
| S-14 | Medium | `acl_custody_log_create` | Staff/security can insert manual custody entries with **any `handled_by` and `timestamp`**. | Forged, backdated custody history (immutable once written). | Before-insert BR forcing `handled_by = gs.getUserID()`, `timestamp = now` for interactive inserts; field ACLs. |
| S-15 | Medium | No state-machine BR on Lost/Found items | Staff/security can set any state (e.g. `returned`) directly. | Bypass of claim/handover process. | Before-update BR with an allowed-transition table; system-only transitions. |
| S-16 | Low | `claim-validation.ts:522,532`; `server_script.js:286`; webhook `:676` | Internal sys_ids / exception text returned to end users. | Information disclosure. | Generic messages; log details server-side. |
| S-17 | Low | `twilio-service.ts`, `whatsapp-sync.js` | Phone numbers and message text written to syslog / console. | PII in logs. | Mask (last 4 digits). |
| S-18 | Low | Widget `attachBase64Photo` (`server_script.js:62-80`) | Trusts the client data-URI MIME; no magic-byte check (the webhook has one); errors swallowed silently. | Non-image content uploaded as image/*; silent photo loss. | Reuse webhook `validatePhotoPayload`; report failure. |
| S-19 | Low / info | `acl_sys_attachment_lf_read` | Additive ACL on `sys_attachment`. It does **not restrict** anything; access is governed by the OOTB parent-record ACL. The comment ("strictly visible") overstates it. | Misleading; true protection comes from the record read ACLs (which are OK). | Document correctly or replace with a deny-unless rule. |
| S-20 | Low | Git | The hardening commits (Steps 1–10) exist **only on local branch `fix/audit-hardening`**; `origin/main` (public GitHub) is at `92697d2`. Public history also contains the desk phone number and an ngrok URL. The committed `session.data.json` in `5cf02f9` was a logged-out session (verified: no live token). | Public repo shows the vulnerable pre-hardening code. | Push / PR the branch; rotate the ngrok URL. |

**Checked and found OK (CODE):** Angular templates use `{{ }}` interpolation only (no `ng-bind-html`/`$sce.trustAsHtml`), so no stored XSS path was found. The portal page is `public:false`. Webhook uses constant-time secret compare and validates image magic bytes and size. Custody log has deny ACLs + an abort BR. Field write ACLs protect number/reporter/claimant/state/score fields. CSRF is handled by the Service Portal `X-UserToken`. No `eval`, no string-built encoded queries from user input (all `addQuery` with values), so no GlideRecord injection found.

**Authentication / session / impersonation:** handled by the platform; the app adds nothing custom. Not testable without the instance.

---

## 5. Database and data integrity

| ID | Issue | Evidence |
|---|---|---|
| D1 | Chain **Lost → Match → Claim → Found → Custody** is only partly referential: Claim does not reference Match; Handover task does not reference Claim. | A1, A2 |
| D2 | **Invalid status combinations are reachable:** two accepted matches on one found item; Lost/Found `matched` with no accepted match (after un-accept); Found `matched` after `returned` (accept on a returned item); Lost `matched` while its found item is `returned` to someone else (override). | D-workflow |
| D3 | **Zombie suggestions** for returned/closed items and stale scores. | C-9 |
| D4 | Deleting a Found Item: matches cascade-delete (BR). Claims (mandatory ref) and **immutable custody logs** still reference it. Whether the platform's reference cascade clears/blocks/fails against the custody-log abort BR is **INSTANCE-NEEDED**. Deleting a Lost Item leaves claims with a cleared/dangling `lost_item`. | `cascade-delete-matches.ts` |
| D5 | **Number collisions:** demo data hard-codes `LOST0001001-0001006`, `FOUND0001001-0001006`, `LOST/FOUND/CLM0002xxx`, while the `sys_number` counters start at **1000**. The counter will generate 0001001… and later 0002001…, duplicating demo numbers; `number` has no unique index. | `sample-items.now.ts`, `sys_number_*.xml` |
| D6 | Choice fields are not validated server-side (`category`, match `status`). | B, D |
| D7 | Mandatory dictionary flags (`proof_of_ownership`, `item_title`, `found_item`) are **not** enforced for scripted inserts. | E-2 |
| D8 | No retention/archival: ID-card and phone data kept forever. A purge property exists but there is no job. | `retention.purge_enabled` |
| D9 | No `source` field; channel derived from text (A6). No `found_date` for WhatsApp/quick hand-in (date points lost). | |
| D10 | Date timezone handling (A-6), INSTANCE-NEEDED. | |

Defaults: `state` defaults are correct (lost=open, found=stored, match=suggested, claim=submitted). `reporter`/`logged_by`/`claimant` default to the current user, which is wrong for REST/guest contexts (G-1).

---

## 6. AI matching algorithm review

**Implementation type: 100% rule-based (deterministic weighted scoring + Dice token overlap). No Generative AI, no ML, no Now Assist, no external AI API.** The PDF's "Generative AI comparison of descriptions" is **not implemented**.

### 6.1 Executed scenarios (EXEC: real `computeMatchScore` under Node with mocked Glide)

Baseline: Lost and Found = laptop / HP / Black / "Black HP laptop with a sticker on the lid. 15-inch screen.", both Library, 4.5 h apart.

| # | Scenario | Score | Band | Outcome | Assessment |
|---|---|---|---|---|---|
| 1 | Exact match | 100 | high | suggested | ✔ correct |
| 2 | Same category, **different brand** (Dell) | **85** | **high** | suggested + owner alerted | ✘ should be low/medium; brand conflict is strong negative evidence |
| 3 | Similar description, **different colour** | **85** | **high** | suggested + alerted | ✘ same issue |
| 4 | Same location/date, different item (wallet) | n/a | n/a | **never compared** (category filter) | ✔ correct outcome, but a mis-categorised real match is also never compared |
| 5 | Missing description (both) | 70 | medium | suggested | ~ acceptable |
| 5b | Missing desc + brand/colour missing one side | 50 | medium | suggested | ⚠ inflated by blank bonus |
| 6 | Category only, everything else missing on one side | **30** | low | **suggested** | ✘ zero real evidence still suggested |
| 7 | Same category, otherwise unrelated | 20 | low | dropped | ✔ |
| 8 | Colour "black" vs "matte black" | 85 | high | colour = 0 | ⚠ no fuzzy colour |
| 9 | Brand "HP" vs "H.P." | 85 | high | brand = 0 | ⚠ no normalisation |
| 10 | Found **2 days before** it was lost | **97** | high | suggested | ✘ chronologically impossible |
| 11 | Real WhatsApp found item (no date/location, boilerplate text) | 36 | low | suggested | ✘ a true match ranks low |
| — | Missing image | n/a | n/a | Images are not used in scoring at all | Informational |
| — | One lost ↔ many found / one found ↔ many lost | n/a | n/a | Each pair scored independently; unique index prevents duplicates; no per-item top-N cap | OK; add top-N |
| — | Already returned item | n/a | n/a | Excluded as a new candidate, **but existing suggestions remain `suggested`** | ✘ D3 |

**Normalisation:** the score is an absolute sum, provably within 0–100 (EXEC, max case = 100; `Math.round(dice*30) ≤ 30`). Because category is a hard filter, every stored suggestion has ≥ 20 points from category alone, so the effective range is 20–100 and the bands are skewed upward.

### 6.2 Recommended algorithm corrections

1. **Contradiction penalties:** both brands present and different gives −15 (or cap band at "medium"). Same for colour, with a colour-family map (black/matte black/charcoal).
2. **Remove the one-side-blank bonus** (give 0, and rescale by the max achievable points: `score = earned / available × 100`), so missing data neither inflates nor kills the score.
3. **Directional date:** `found_date < last_seen_date − 1 h` gives 0 and a flag. Use a decay curve.
4. Text: stop-words, simple stemming, synonym map (mobile/phone, specs/glasses, ID/identity card), strip WhatsApp boilerplate before tokenising, and store matched tokens in the breakdown for explainability.
5. Rescore on `description`/`item_title` change; retract/downgrade suggestions that fall below threshold or whose items leave `open`/`stored`.
6. Optional real AI step (as promised): a Script Include `LFMatchAI` that calls Now Assist / an LLM **only for the top-N rule-based candidates**, with a timeout, JSON-schema validation of the response, clamping to 0–100, and **fallback to the rule score** on any failure. Record `ai_used`, `ai_score`, `ai_reason` on the match.

---

## 7. Flow Designer review

| Flow | Trigger | Issues |
|---|---|---|
| **Claim Approved Handover and Notify** | Record updated, `verification_state=approved`, strategy `unique_changes`, runAs system | (1) Fires on every later update while approved, giving **duplicate tasks/emails**. Use "changes to approved" or "Once". (2) Creates a record on base `task` (cross-scope, no claim link). (3) `assigned_to = approver` (may be empty if approved via classic form without the UI policy). (4) Notification referenced by hard-coded sys_id (it does match `notif_claim_approved`: CODE). (5) No error handling / no failure branch. |
| **Daily Ageing Found Items Desk Alert** | Daily 09:00 | (1) Hard-coded recipient address. (2) Email has no item list or link. (3) Will alert every day for the same items (no "already alerted" tracking). (4) Ignores `matched`/`handover_pending` items stuck for weeks. |

**Should be automated but are manual:** desk notification of new claims; SLA/escalation for claims not reviewed in N hours; handover task closure on completion (currently a BR doing string search); retention/archival of returned items after N days; reminder to owners with an approved claim who haven't collected; auto-close/expire stale lost reports (e.g. 60 days) with a notification; disposal/donation workflow for items unclaimed > 90 days.

No infinite loops were found: BR updates to items don't re-trigger match BRs except rescore, which is filtered on specific fields. But `match-accepted` → item `update()` → item rescore BR is *not* triggered (state-only change), which is good.

---

## 8. UI / UX review (CODE only; not rendered in a browser)

| Persona | Observations |
|---|---|
| Student reporting lost | Simple single-page form; title/location/date required client-side; photo optional. No duplicate warning; no way to withdraw or edit a report from the portal; date field has no max. |
| Student reporting found | Allowed (detailed form and 3-click hand-in). Message "The owner is notified automatically" / "AI match engine notified" is inaccurate (owners are notified only for HIGH matches; no AI). |
| Staff registering found | Same portal form; no "confirm received at desk" step (B-1). Classic form has no client validation. |
| Admin reviewing matches | Side-by-side card with breakdown. One-click Accept, **no confirmation**. No photo comparison of the *lost* item (lost photos are never loaded for reviewers). No paging beyond 50. Classic UI has no Accept/Reject buttons. |
| Admin approving claims | Approve/Reject/Complete buttons; no confirmation; no place to record ID verification or recipient. |
| User tracking claim | "My claims" + progress tracker for the **latest report only**. |

Other: 30-second auto-refresh re-runs the entire server script for every open tab (perf). Heavy inline styles. Some `aria-label`s on nav; form labels/`for` association and keyboard/contrast **not verified**. Responsive desktop/mobile layouts exist. Empty states exist (Step 10 commit). Dashboard tiles are computed in the widget, so they are not reusable Reports.

**Dashboard accuracy (CODE):** "Recovery rate" = returned **found** items / all found items. The PDF defines it as recovered **lost reports** / lost reports. "Time to match" measures found_date → **human acceptance** (`matched_on`), not registration → suggestion (the PDF's "< 1 minute" goal). Neither metric matches its stated definition.

---

## 9. Functional and negative test cases

Status legend: **EXEC-PASS / EXEC-FAIL** = actually executed. **NOT RUN** = not executed (needs instance); "Predicted" is the code-review expectation, not a result.

| Test ID | Module | Scenario | Expected | Actual / Predicted | Status | Severity |
|---|---|---|---|---|---|---|
| TC-M01 | Matching | Exact match | 100, high | 100, high | **EXEC-PASS** | — |
| TC-M02 | Matching | Different brand | ≤ medium | 85 high | **EXEC-FAIL** | High |
| TC-M03 | Matching | Different colour | ≤ medium | 85 high | **EXEC-FAIL** | High |
| TC-M04 | Matching | Different category, same place/date | not suggested | not compared | **EXEC-PASS** | — |
| TC-M05 | Matching | Category only, other side blank | not suggested | 30, suggested | **EXEC-FAIL** | Medium |
| TC-M06 | Matching | Unrelated same category | not suggested | 20, dropped | **EXEC-PASS** | — |
| TC-M07 | Matching | Found before lost (2 d) | low | 97 high | **EXEC-FAIL** | Medium |
| TC-M08 | Matching | "HP" vs "H.P." | brand match | brand 0 | **EXEC-FAIL** | Low |
| TC-M09 | Matching | WhatsApp true match | ≥ medium | 36 low | **EXEC-FAIL** | Medium |
| TC-M10 | Matching | Score bounds 0–100 | within | max 100, min 0 by construction | **EXEC-PASS** | — |
| TC-M11 | Matching | Missing description | handled | 70 medium | **EXEC-PASS** | — |
| TC-L01 | Lost | Submit valid lost report (portal) | LOSTxxxx, state open, matches created | Predicted pass | NOT RUN | — |
| TC-L02 | Lost | Missing title/location/date | Error | Predicted pass (server check) | NOT RUN | — |
| TC-L03 | Lost | Future last-seen date | Rejected | Predicted accepted | NOT RUN | Medium |
| TC-L04 | Lost | Invalid category via crafted `c.server.get` | Rejected | Predicted stored as-is | NOT RUN | Medium |
| TC-L05 | Lost | Same report submitted twice in 10 s | Duplicate warning | Predicted 2 records | NOT RUN | Medium |
| TC-L06 | Lost | Reporter withdraws report | State closed | No feature | NOT RUN | Medium |
| TC-L07 | Lost | IST datetime round-trip | Same time displayed | Predicted +5:30 shift | NOT RUN | Medium |
| TC-F01 | Found | Student logs found item | Pending desk confirmation | Predicted stored + custody by student | NOT RUN | High |
| TC-F02 | Found | Student edits found item via Table API | 403 | Predicted denied (ACL) | NOT RUN | — |
| TC-F03 | Found | Security sets state=returned w/o claim | Blocked | Predicted allowed | NOT RUN | Medium |
| TC-R01 | Review | Accept suggested match | Items matched, others rejected | Predicted pass | NOT RUN | — |
| TC-R02 | Review | Re-accept an auto-rejected match | Blocked | Predicted 2 accepted matches | NOT RUN | High |
| TC-R03 | Review | Accepted → rejected | Items revert | Predicted items stay matched | NOT RUN | High |
| TC-R04 | Review | Accept match on returned found item | Blocked | Predicted found → matched | NOT RUN | High |
| TC-R05 | Review | Student calls `update_match_status` | Denied | Predicted denied (role check) | NOT RUN | — |
| TC-C01 | Claim | Owner claims with accepted match | Submitted | Predicted pass | NOT RUN | — |
| TC-C02 | Claim | User claims item without accepted match | Rejected | Predicted rejected (BR) | NOT RUN | — |
| TC-C03 | Claim | Claim on another user's lost report | Rejected | Predicted rejected (BR) | NOT RUN | — |
| TC-C04 | Claim | Empty proof via crafted request | Rejected | Predicted accepted | NOT RUN | Medium |
| TC-C05 | Claim | Staff approves own claim | Rejected | Predicted rejected (BR) | NOT RUN | — |
| TC-C06 | Claim | submitted → completed | Rejected | Predicted rejected (BR) | NOT RUN | — |
| TC-C07 | Claim | Two claims on same item concurrently | One accepted | Predicted both may pass (race) | NOT RUN | Low |
| TC-C08 | Claim | Desk walk-in claim | Recipient recorded | Predicted staff recorded as claimant | NOT RUN | High |
| TC-H01 | Handover | Approve claim | 1 task, 1 email, found handover_pending | Predicted pass | NOT RUN | — |
| TC-H02 | Handover | Edit approved claim again | No new task | Predicted duplicate task/email | NOT RUN | Medium |
| TC-H03 | Handover | Complete claim | Both returned, custody returned, task closed | Predicted pass except task close (cross-scope) uncertain | NOT RUN | Medium |
| TC-N01 | Notif | High match insert | Email + WA to reporter | Predicted pass | NOT RUN | — |
| TC-N02 | Notif | New claim | Desk notified | No notification exists | NOT RUN | Medium |
| TC-S01 | Security | Student inspects widget JSON | No integration URL | Predicted `openwaUrl` present | NOT RUN | High |
| TC-S02 | Security | Unauthenticated POST to bridge `/sendText` | 401 | Predicted message sent | NOT RUN (do **not** run against real numbers) | Critical |
| TC-S03 | Security | Matched owner reads found item | No finder PII | Predicted finder phone in description | NOT RUN | High |
| TC-S04 | Security | Webhook without secret | 401 | Predicted 401 | NOT RUN | — |
| TC-S05 | Security | Webhook message "hi" (new sender) | No record | Predicted Found Item created | NOT RUN | High |
| TC-S06 | Security | Webhook "found bag inside library" | Category bag | Predicted id_card | NOT RUN | High |
| TC-S07 | Security | Auditor posts any action | Denied | Predicted denied | NOT RUN | — |
| TC-S08 | Security | Custody log update/delete | Denied | Predicted denied | NOT RUN | — |
| TC-D01 | Data | Generate ~10 new lost records after demo install | Unique numbers | Predicted collision at LOST0001001 | NOT RUN | Medium |
| TC-D02 | Data | Delete found item with custody logs | Consistent | Unknown | NOT RUN | Medium |
| TC-P01 | Perf | Portal load with 5,000 found items (staff) | < 3 s | Predicted multi-MB payload, slow | NOT RUN | Medium |

---

## 10. Performance and scalability

| Area | Finding | Scale impact |
|---|---|---|
| Widget found-item query | **No limit**: loads every found item (all states) and serialises it to the browser for staff/security/admin/auditor (`server_script.js:317-417`). | 5,000 items is a multi-MB JSON every refresh. |
| Widget lost-item query | No limit for staff/admin/auditor. | Same. |
| Auto-refresh | Every 30 s per open tab re-runs the **entire** server script (≈ 20+ queries, 2 full-table loops for time metrics, 50 × 2 `getRefRecord`). | 20 desk tabs ≈ 40 full widget executions/min. |
| N+1 queries | `getRefRecord()` per match row; per-student photo lookup per item. | Moderate. |
| Time metrics | `GlideRecordSecure` loops over every matched/returned found item to average durations; should be a GlideAggregate or stored duration field. | Grows linearly forever. |
| Scoring | Runs **synchronously in the user's insert/update transaction**; per candidate 1 query + 1 insert/update. 1,000 open laptops means ~2,000 DB ops before the form returns (and inside the WhatsApp REST call). | Thousands OK-ish; tens of thousands is slow. Move to async BR / event + Script Include, cap candidates (date window 30–60 days). |
| Rate limit & dedup | GlideAggregates per webhook call; fine. | — |
| Attachments | Base64 up to ~7 MB through `c.server.get` (the whole widget payload is returned in the same response). | Slow uploads; memory. |

**Conclusion:** comfortable for hundreds of records; the portal degrades noticeably at a few thousand because of unbounded loads and the 30-second polling. The data model itself scales fine.

---

## 11. Missing features vs. PDF commitments

| Promised in PDF | Status |
|---|---|
| Generative AI (Now Assist) description comparison | **Not implemented** |
| Lost & Found **Workspace** for administrators | **Not implemented** |
| Employee Center / **UI Builder** portal | Implemented as a classic **Service Portal widget** instead |
| Reports & Dashboards module | Dashboard hand-coded in widget; **no `sys_report`/PA** |
| Script Includes (decoupled matching service) | **Not implemented** (TS module inside BRs) |
| Admin approval process / approval activities | Manual state change; **no Flow approval action** |
| Handover activities with verification | Task only; **no recipient verification record** |
| Email **and portal** notifications | Email + WhatsApp; no in-portal notification centre |
| Audit log | Custody log only; **table audit off** |
| Retention rules | Property only; **no job** |
| Photo comparison during review | Found photo only; **lost photo not shown** |
| Virtual Agent, QR, mobile (optional) | Not implemented (mobile-responsive portal exists) |
| WhatsApp integration | Implemented (not in PDF): adds the S-1, S-3, S-8 and S-9 risks |

---

## 12. Production readiness assessment

| Area | Ready? | Required before go-live |
|---|---|---|
| Data privacy | ✘ | Fix S-1…S-3, S-11, S-13; privacy notice; field ACLs on PII; mask finder data |
| Role management | ~ | Roles are sensible; need SSO/LDAP group mapping and an onboarding process; remove `admin` from module role lists where not needed |
| Backup & recovery | n/a | Platform-managed; document restore procedure for app data |
| Audit history | ✘ | Enable table audit (S-5); custody insert controls (S-14) |
| Data retention | ✘ | Retention/archival job; legal sign-off on ID-card data |
| Error monitoring | ✘ | Failures are `gs.warn`/silent catch; add an error table or event + desk notification for integration failures |
| Administrative controls | ~ | No admin UI for thresholds/weights (hard-coded); move to system properties |
| Configuration management | ~ | Remove hard-coded instance URL/email; environment-specific properties |
| Deployment | ~ | SDK build → app repo / update set exists (`dist/`). The **hardening branch is not merged/pushed**. Demo data must not install in prod (`installMethod: 'demo'` is used, which is good) and the number-collision issue must be fixed |
| Integration readiness | ✘ | Open-WA via ngrok + personal number is **not production-grade** (unofficial WhatsApp client, ToS risk). Use WhatsApp Business API (Twilio/Meta) with an integration user + signed webhooks |
| User onboarding | ✘ | No help text, no knowledge articles, no in-app guidance for desk staff |

**Overall: Not production-ready. Suitable as a hackathon demo once the P0 items are fixed.**

---

## 13. Prioritized issue register

| Issue ID | Issue | Module | Severity | Impact | Recommended Fix | Priority |
|---|---|---|---|---|---|---|
| LF-01 | Unauthenticated outbound WhatsApp bridge (`/sendText`), sessionId leak | Integration (`whatsapp-sync.js`) | Critical | Anyone can message any number as the college | Auth header/HMAC in bridge, localhost/IP allow-list, strip `/health` | **P0** |
| LF-02 | `openwaUrl` sent to all portal users | Portal server script | High | Exposes LF-01 endpoint | Admin-only, never send URL | **P0** |
| LF-03 | Finder name/phone exposed to matched owner | Webhook, Portal, ACL | High | PII disclosure | Dedicated fields + field read ACLs; sanitise description | **P0** |
| LF-04 | Match status: no value/transition/state validation | Portal, `match-accepted` BR | High | Multiple accepted matches, stuck/flipped states | Transition guard BR + state checks + undo reset | **P0** |
| LF-05 | Table auditing disabled | All tables | High | No forensic trail | `audit: true` | **P0** |
| LF-06 | Ownership proof written after seeing full item details | Portal, found-item read ACL | High | Fraudulent claims | Mask until approval; secret-attribute questions | **P0** |
| LF-07 | Non-desk users create items directly in "stored" custody | Portal, webhook, custody BR | High | False chain of custody | `pending_dropoff` state + desk confirmation | **P0** |
| LF-08 | WhatsApp: unclassified msgs become Found Items; substring category bug | Webhook | High | Phantom records, missed matches | Require intent; word-boundary regex | **P0** |
| LF-09 | No Generative AI despite claims; "AI" wording | Matching, UI, PDF | High (honesty/scope) | Judges/users misled | Either implement AI step with fallback or relabel "rule-based smart matching" | **P1**: AI step implemented (see LF-09 status) |
| LF-10 | Scoring: mismatches still HIGH, blank bonus, directional date, no normalisation | Scoring engine | High | Wrong owners alerted, wrong accepts | §6.2 changes | **P1**: Fixed: contradiction penalties, no blank bonus (earned/available, min denominator 60), directional date, stop-words/stemming/synonyms, colour families; High needs brand or colour |
| LF-11 | Auto-rejected siblings stamped as human-reviewed; never restored after claim rejection; no rescore | Match BRs, claim BR | High | Valid matches lost permanently | `superseded` status; restore + rescore on claim reject | **P1**: Fixed: siblings become `superseded` (not human-rejected) and are restored + rescored when the acceptance is undone or the claim rejected |
| LF-12 | Zombie/stale suggestions | Scoring, claim BR | Medium | Noise in queue and student view | Retract on state exit / below threshold | **P1**: Fixed: rescore below 30, withdrawal and disposal close open suggestions as `superseded` |
| LF-13 | Desk override records staff as claimant; no recipient identity | Portal, claim | High | Wrong person on record; wrong notifications | Recipient fields; set claimant to real user if known | **P1** |
| LF-14 | Handover: no recipient verification; approver overwritten; duplicate flow runs; task on base `task` with text link | Flow, claim BR, portal | High | Weak release control, duplicate tasks | Handover record + scoped task table + trigger fix | **P1**: Partly: claim flow now triggers on CHANGES TO approved (no duplicates); handover task still on base `task` |
| LF-15 | WhatsApp reports for unknown numbers owned by REST user (guest?); fuzzy phone→user mapping | Webhook | Medium | Unclaimable reports, mis-attribution | Exact verified mapping; explicit unassigned handling | **P1**: Fixed: exact phone match, unique-tail fallback only; unknown numbers unassigned; registration links them |
| LF-16 | Missing server-side validation (category, location, dates, proof, lengths) | Portal | Medium | Bad data, bypass of client checks | Validation Script Include | **P1**: Fixed in portal: category/location/length validation server-side |
| LF-17 | Datetime set with `setValue` from local input | Portal | Medium | Time shift (INSTANCE-NEEDED) | `setDisplayValue` | **P1**: Fixed: datetime parsed in the user's time zone; future dates rejected (instance test pending) |
| LF-18 | Notification gaps (desk new claim/high match; reject/complete email; promotion) | Notifications | Medium | Delays, user confusion | Add 4 notifications | **P1**: Fixed: desk emails for new claim, high match, registration; owner emails for claim rejected/completed |
| LF-19 | No withdraw/cancel; reporter can edit after match; `closed` unused; no reopen | Lost item ACL/UI | Medium | Stale reports; report tailoring | Withdraw action; lock fields after open; admin reopen | **P1**: Partly: reporter can withdraw open reports (`withdrawn`); field lock after match not done |
| LF-20 | Missing promised components (Workspace, UI Actions, Reports, Script Include) | Architecture | Medium | Gap vs submission | Build minimal versions | **P1** |
| LF-21 | Tables public cross-scope readable | Tables | Medium | PII to other apps | Restrict scope access | **P2** |
| LF-22 | Internal ids/exceptions shown to users | Claim BR, portal, webhook | Low | Info disclosure | Generic messages | **P2**: Partly: portal action errors are generic and logged |
| LF-23 | Phone numbers in logs | Integration | Low | PII in logs | Mask | **P2** |
| LF-24 | Demo numbers collide with auto-number counters; no unique number | Demo data, tables | Medium | Duplicate record numbers | Renumber demo ≥ 9000000 or start counters higher; unique index | **P2** |
| LF-25 | Portal performance (unbounded loads, 30-s polling, sync scoring) | Portal, BRs | Medium | Slow at scale | Paging, record watcher, async scoring | **P2** |
| LF-26 | Claim uniqueness race | Claim BR | Low | Two active claims | DB-level guard (unique index on found_item + active flag) | **P2** |
| LF-27 | Forgeable manual custody entries | Custody ACL | Medium | Fake history | Force handled_by/timestamp | **P2** |
| LF-28 | No Lost/Found state machine | BRs | Medium | Process bypass | Transition BR | **P2** |
| LF-29 | No retention/archival job | Data | Medium | Privacy/compliance | Scheduled job + property | **P2**: Fixed: Flow Designer retention flag (60 days) + Desk Staff approval flow; lifecycle BR and custody trail |
| LF-30 | Delete cascade vs immutable custody / claims | Data | Medium | Orphans/inconsistent deletes | Prevent delete of items with custody/claims; archive instead | **P2** |
| LF-31 | Rescore ignores description/title changes | Scoring BRs | Low | Missed matches | Extend filter | **P2** |
| LF-32 | Dashboard metric definitions wrong (recovery rate, time-to-match) | Portal | Medium | Misleading KPIs | Correct formulas; add `first_suggested_on` | **P2**: Fixed: recovery rate on lost reports; time to first suggestion; precision by method (Desk console) |
| LF-33 | Enumeration via masked suggestions; no report rate limit | Portal | Medium | Storage probing | Hide attributes pre-acceptance; rate limit | **P2** |
| LF-34 | Webhook rate limit counts records, fails open; shared-secret only | Webhook | Medium | DoS / secret replay | Request throttle, HMAC + timestamp | **P2** |
| LF-35 | Hard-coded instance URL and desk email | Webhook, Flow | Low | Breaks on promotion | System properties | **P2**: Partly: WhatsApp portal URL from `glide.servlet.uri`; flow desk email still hard-coded |
| LF-36 | Portal photo upload lacks magic-byte check; silent failure | Portal | Low | Bad uploads | Reuse webhook validator | **P2** |
| LF-37 | REST route snc_internal + no auth: verify it works | REST API | Low | Integration may fail | Instance test; dedicated integration user | **P3** |
| LF-38 | sys_attachment ACL comment overstates protection | ACL | Info | Misunderstanding | Fix documentation | **P3** |
| LF-39 | Hardening branch not pushed; public history has old code/phone/ngrok URL | Repo | Low | Public sees vulnerable code | PR & merge; rotate URL | **P3** |
| LF-40 | No confirm dialogs on Accept/Approve/Complete | Portal UX | Low | Accidental decisions | Confirm modal | **P3**: Fixed: confirm dialogs on accept/reject match and approve/reject/complete claim |
| LF-41 | Lost photo not shown to reviewers; no paging beyond 50 matches | Portal UX | Low | Weaker review | Show both photos; paging | **P3** |
| LF-42 | Report source derived from description text | Data model | Low | Wrong channel stats | `source` choice field | **P3** |

---

## 14. Correction and implementation plan

Each step is small, keeps existing behaviour where it works, and is ordered by priority. **No step will be started until you approve.**

### Phase P0: security and integrity (do first)

**Step 1: Lock the outbound bridge (LF-01)**
- *Component:* `whatsapp-sync.js` (`startOutboundBridgeServer`), property `x_2334487_lost_and.openwa.api_key`.
- *Existing:* `/sendText` forwards any request; `/health` returns sessionId.
- *Required:* reject requests without a valid `api_key` header (constant-time compare against config); `/health` returns only `{ok:true}`.
- *Change:* add `config.bridgeApiKey`, check `req.headers['api_key']`, and return 401 otherwise. ServiceNow already sends `api_key` (`twilio-service.ts:96`).
- *Test:* curl without the header gives 401; with the header (to a test number you own) gives 200; ServiceNow notification still delivered.
- *Outcome:* the endpoint is no longer an open relay.

**Step 2: Stop leaking integration details (LF-02)**
- *Component:* `server_script.js:1051-1058`.
- *Change:* build `data.integrationStatus` only when `roleProfile.isAdmin`, and drop `openwaUrl` entirely (show "configured / not configured").
- *Test:* as a student, inspect the `c.data` JSON; no integrationStatus. Admin dashboard still shows the provider.

**Step 3: Remove finder PII from owner-visible data (LF-03)**
- *Components:* `whatsapp-webhook-handler.ts:598,631`; new fields `reported_by_name` (string) on both item tables; field read ACLs on `found_item.wa_phone`, `found_item.logged_by`, `found_item.reported_by_name` (desk roles only); `server_script.js` owner card.
- *Change:* description stores only the parsed message body; sender details go to the new fields. A one-off fix script cleans existing descriptions (run with your approval only).
- *Test:* matched owner's card and Table API read show no phone/name; desk still sees them.

**Step 4: Match transition guard (LF-04, LF-11 partial)**
- *Components:* new before-update BR on `x_2334487_lost_and_match` + `match-accepted.ts` + `server_script.js:243-256`.
- *Required:* allowed transitions `suggested→accepted|rejected`, `accepted→rejected` (undo; only if no active claim). Accept only when lost=`open` and found=`stored`. Undo resets both items to open/stored and clears `matched_on`. Portal validates `status ∈ {accepted, rejected}`.
- *Test:* TC-R02, TC-R03, TC-R04 must be blocked or handled; TC-R01 unchanged.

**Step 5: Enable auditing (LF-05)**
- *Component:* each `Table({... audit: true })` for lost_item, found_item, match, claim, location.
- *Test:* change a claim field and view History; entry present.

**Step 6: Hide details until claim approval (LF-06)**
- *Components:* `server_script.js:611-640`, `acl_found_item_read` (owner branch), `acl_sys_attachment_lf_read`.
- *Required:* accepted-match owners see category, colour, area and date only; description, brand, photo and storage only after claim `approved`. Claim form asks 2–3 verification questions on hidden attributes (free text) plus a server-side minimum length of proof (e.g. ≥ 20 chars).
- *Test:* owner with an accepted match sees the masked card; after approval, full card. Empty proof via crafted request is rejected.

**Step 7: Real custody intake (LF-07)**
- *Components:* `found_item.state` new choice `pending_dropoff`; portal `log_found`/`quick_handin`/webhook set it for non-desk users; `process-found-item.ts` writes "Reported by finder" and only scores; new desk action "Confirm received" sets `stored` + custody "received" (handled_by = desk user) + optional storage location.
- *Test:* student log gives pending_dropoff, matches still suggested, no "stored" custody until desk confirms.

**Step 8: WhatsApp classification fixes (LF-08)**
- *Component:* `whatsapp-webhook-handler.ts:505-539, 621`.
- *Change:* if neither intent is detected, reply with the template and create nothing. Use `\b` word-boundary regexes for category keywords.
- *Test:* "hi", "thanks", "found bag inside library", "lost my monkey keychain" give the correct outcomes (TC-S05/S06).

### Phase P1: workflow correctness

**Step 9: Scoring engine v2 (LF-10, LF-12, LF-31)**: `scoring-engine.ts` as §6.2: contradiction penalties, no blank bonus with normalisation by available points, directional date, stop-words/synonyms, boilerplate stripping, matched-token explanation, retract/downgrade stale suggestions; add `description`/`item_title` to rescore filters. *Test:* re-run the EXEC harness (all TC-M cases) and expect M02/M03/M05/M07/M09 to pass. Move the engine into a **Script Include** (`LFMatchingService`) (LF-20 partial).

**Step 10: Superseded instead of auto-rejected (LF-11)**: new match status `superseded`, set by `match-accepted.ts` with `reviewed_by` empty; on claim rejection or match undo, `superseded → suggested` and rescore both items. *Test:* accept A, reject claim; previously superseded B reappears.

**Step 11: Walk-in recipient identity (LF-13)**: claim fields `recipient_user` (ref), `recipient_name`, `recipient_id_number_last4`; portal override form collects them; claimant set to `recipient_user` when provided; custody event `override_claim`. *Test:* TC-C08.

**Step 12: Handover record (LF-14)**: scoped table `x_..._handover_task` extending `task` with `claim` reference + `id_verified`, `received_by_name`, `handed_over_by`, `handed_over_on`. The flow creates it (trigger "changes to approved", run once). Claim `completed` requires the handover task closed with `id_verified=true`. Keep `approver` unchanged on completion (store `completed_by`). *Test:* TC-H01–H03.

**Step 13: Server-side validation & datetime (LF-16, LF-17)**: `LFValidation` Script Include used by the portal: choice/location/date/length checks; `setDisplayValue` for dates. *Test:* TC-L03, L04, L07.

**Step 14: Notifications (LF-18)**: desk email on new claim; desk email on new HIGH match; owner email on claim rejected/completed; high-match email on band promotion (with "pending desk review" wording). *Test:* each trigger once, no duplicates.

**Step 15: Lost report lifecycle (LF-19)**: portal "Withdraw" (open→closed, reporter only, via Script Include); write ACL condition locking match-relevant fields when `state != open`; admin "Reopen" UI Action with reason.

**Step 16: Minimal UI Actions + Workspace/Reports (LF-20)**: classic UI Actions *Accept Match / Reject Match / Approve / Reject / Complete Claim* (with confirm); 4–6 `sys_report` records (open lost, stored ageing, recovery rate, matches by band, hot-spot locations) on a dashboard. A Workspace is optional (larger effort).

**Step 17: WhatsApp ownership mapping (LF-15)**: exact E.164 match; if none, leave reporter empty and flag "unregistered WhatsApp reporter" for desk follow-up. *Test:* unknown number, so no guest reporter.

**Step 18: Relabel or implement AI (LF-09)**: decide: (a) rename UI/messages to "smart matching (rule-based)", or (b) implement the optional AI step in `LFMatchingService` with timeout + validation + fallback. **Your decision needed.**

### Phase P2/P3: hardening and polish

Steps 19–30 map 1:1 to LF-21…LF-42 as described in the register (scope access, generic errors, log masking, demo renumbering, portal paging + record watcher instead of 30-s polling + async scoring, claim race guard, custody insert enforcement, item state machine, retention job, delete protection, metric definitions, enumeration controls, webhook HMAC, property-driven URLs/emails, upload validation, confirm dialogs, lost photo in review, `source` field, push/PR the branch).

**Testing approach for every step:** extend the local Node harness (already proven to run the real scoring engine) for pure logic; for platform behaviour, run the TC-xx cases in §9 on the **PDI with demo data only**, never against real phone numbers or production data, and record results as EXEC-PASS/FAIL.
