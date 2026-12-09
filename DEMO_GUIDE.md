# Lost & Found: setup, demo and how it works

Everything here runs on a free ServiceNow Personal Developer Instance (PDI). The only external piece is the optional AI step, which uses the free Google Gemini API tier.

## 1. How do emails and WhatsApp messages reach people?

The app only messages people whose contact details it already holds. It never guesses.

| Channel | Who receives it | Where the address comes from |
|---|---|---|
| Email | The person who reported the item, the claimant, or the desk group | The user's account (`sys_user.email`), filled in at registration. Desk emails go to members of the **Lost & Found - Desk Staff** group. |
| Email (registration result) | The applicant | The email typed on the registration form. It is passed with the event, because the account is still inactive at that point. |
| WhatsApp reply | Whoever sent the WhatsApp message | WhatsApp includes the sender's number with every incoming message. The number is stored in `wa_phone`, and the reply goes back to it. |
| WhatsApp alert (high-confidence match, claim update) | The person who reported the item | Their account's `mobile_phone` (from registration), or else the `wa_phone` of their WhatsApp report. |

If the app has no address for someone, nothing is sent. Examples are a portal user with no email, or a WhatsApp report from an unknown number. That's why registration asks for a mobile number:
- Registering with your WhatsApp number links your earlier WhatsApp reports to your new account.
- After that you also get email updates, and you can claim items in the portal.

## 2. One-time setup on the instance

1. **Deploy:** `npm run deploy`
2. **Desk group:** in **User Administration → Groups**, open *Lost & Found - Desk Staff* and add every desk staff member. The demo data already adds `admin`. Members:
   - receive disposal approvals
   - receive the new-registration, new-claim and high-match emails
3. **Registration domains (optional):** set `x_2334487_lost_and.registration.allowed_domains` to the college email domain, for example `example.edu`.
4. **AI matching (optional, free):**
   - Get a key at https://aistudio.google.com/apikey.
   - Set these properties: `x_2334487_lost_and.ai.api_key`, `x_2334487_lost_and.ai.enabled = true`, and `x_2334487_lost_and.ai.model` (a free model listed in AI Studio).
   - Free-tier data may be used by Google to improve its models, so use demo data only.
5. **Email on a PDI:** two steps are needed.
   - Go to **System Properties → Email Properties** and switch on sending.
   - Go to **System Mailboxes → Administration → Email Accounts** and create an SMTP account (for Gmail: server `smtp.gmail.com`, port 587, TLS/STARTTLS, SMTP AUTH, user = the Gmail address, password = a Gmail *app password*). Use a dedicated project mailbox, not a personal one.
   - Without both, emails are created but never sent; you can see them under **System Mailboxes → Outbound**. **System Diagnostics → Email Diagnostics** shows whether an SMTP account is active.
   - The daily ageing alert in Flow Designer sends to `lostandfound-desk@example.edu`. Change it to the real desk address in the flow (*Daily Ageing Found Items Desk Alert*).
6. **Bridge:** set `BRIDGE_API_KEY` to the same value as `x_2334487_lost_and.openwa.api_key`.
7. **Legacy cleanup:** run `tools/fix-legacy-whatsapp-pii.bg.js` once, in dry-run mode first.
8. **Desk group on older records (optional):** run `tools/backfill-desk-assignment.bg.js` in dry-run mode, then with `DRY_RUN = false`, to set the Desk Staff group on found items and claims created before routing existed.
9. **Lost reports by email (optional):** in **System Properties → Email Properties**, switch on *Email receiving*, and make sure the instance mailbox can receive. Users email the instance address with the subject `Lost: <item>`.
10. **ATF:** set `sn_atf.runner.enabled` to `true` (System Properties) before running the test.

## 3. What's new and where it lives (all ServiceNow-native)

| Feature | ServiceNow feature used | Where |
|---|---|---|
| Self-registration with desk approval | Public Service Portal page, table, business rules, group membership, event-based email | `/lost_found?id=lf_register`; review in **Desk console** or **Lost and Found → Registration Requests** |
| Desk console: key figures, registrations, label lookup, overdue reviews, disposal queue | Service Portal widget | `/lost_found?id=lf_desk`, or **Lost and Found → Desk Console** |
| Retention and disposal | **Flow Designer**: daily scheduled flow, plus an *Ask for Approval* flow for the Desk Staff group | Flows: *Lost & Found - Flag Unclaimed Items for Disposal Review* and *Lost & Found - Disposal Approval*; approve in the Desk console under *Disposal approvals waiting for you* |
| Shelf labels with barcode | Service Portal page, Code 39 barcode | Desk console → find an item → **Print label** |
| Reports for a dashboard | Native reports (`sys_report`) | **Reports → View / Run**, search "Lost & Found"; add them to a dashboard from the report menu |
| Desk alerts (new claim, high-confidence match, registration) and owner emails (claim rejected or completed) | Email notifications | **System Notification → Email → Notifications** |
| AI matching with photos | Async business rules, REST call to the free Gemini tier, rule-based fallback | Match records: *Scoring method*, *AI similarity*, *AI reasoning* |
| Audit trail | Table auditing, custody log | Record history; Custody Log list |
| Report from the catalog | Service Catalog category and record producers | Service Catalog → **Lost & Found** → *Report a lost item* / *Hand in a found item* |
| Report by email | Inbound email action | Email the instance with the subject `Lost: <item>` |
| Named events and event-driven emails | Event registry, notifications on events | **System Policy → Events → Registry**, search `x_2334487_lost_and` |
| Desk queue | `assignment_group` on found items and claims | **Lost and Found → Found Items for My Group** and **Claims to Verify** |
| Rules for integrations | Data policies | **System Policy → Rules → Data Policies** |
| Help articles | Knowledge base *Lost & Found Help* | Student portal home, *Help*; or **Knowledge → Articles** |
| Desk dashboard | Platform Analytics dashboard | **Platform Analytics → Dashboards**, *Lost & Found Desk* |
| Automated platform test | ATF | **Automated Test Framework → Tests**, *Lost & Found: lost report to returned custody* |

Key figure definitions used by the desk console:
- **Recovery rate:** lost reports returned divided by all lost reports, excluding withdrawn ones.
- **Report to first match:** average time from a lost report to its first suggestion.
- **Match precision:** matches accepted by staff divided by matches accepted plus rejected, shown separately for "rules only" and "rules + AI".

## 4. Three-minute demo script

1. **Register.**
   - In a private window, open `/lost_found?id=lf_register`.
   - Register as a student with a mobile number.
   - The page shows the request number and the sign-in user name (the email), and says the desk will verify the request.
2. **Approve.**
   - As `admin`, open the Desk console.
   - Under *Registrations waiting for review*, click **Approve** (it asks you to confirm).
   - The account becomes active, and earlier WhatsApp reports from that number are linked to it.
3. **Lose.** As the student, report lost "AirPods" (white, scratch on the case, Library, today).
4. **Find.**
   - As `admin`, log found "wireless earbuds" (white, small case, scratched, Library).
   - The rules already link "AirPods" and "earbuds" through the synonym list.
   - A few seconds later the AI adds its own rating. Open the match: it shows *AI similarity* and the AI's one-line reason.
   - To show the AI catching what rules miss, also log a found "neckband earphones" (colour: charcoal) against a lost "Boat Rockerz" (colour: black). The wording differs, so the rule score is low, and the AI's view moves it.
5. **Accept.** Accept the match after confirming. Other suggestions for these items close as *Superseded*. The student gets an email telling them to claim.
6. **Claim.**
   - As the student, submit proof of at least 20 characters.
   - The item photo and storage desk stay hidden until the desk approves the claim.
   - The desk gets an email.
7. **Approve and hand over.**
   - The desk approves the claim, checks the college ID, and marks it **Completed**.
   - The custody log shows received, stored, released and returned, each with the person who handled it.
8. **Label.** In the Desk console, find the item and print its label. Scanning the barcode into the lookup box finds it again.
9. **Governance.** Show these:
   - the disposal flow in Flow Designer
   - a disposal approval in the Desk console (*Disposal approvals waiting for you*)
   - the reports
   - `AUDIT_REPORT.md`, showing the app was self-audited and its findings fixed

10. **Platform extras (one minute).**
    - Open Service Catalog → *Lost & Found* and show the two record producers. A future date is refused.
    - Open **Claims to Verify**: claims arrive in the Desk Staff queue.
    - Open the ATF test and its last result: 15 green steps, including the blocked self-approval.
    - Open the event registry entries and the notification *Found Item in Disposal Review*, triggered by `item.disposal_review`.

Demo records already on the PDI (created 2026-12-07): LOST0001053 (grey boAt Rockerz 450 headphones, Library, Rahul Student), FOUND0001067 (the same headphones, handed in by Priya Staff, now *Handover pending*), claim CLM0001060 (desk walk-in, approved), FOUND0001068 (blue Milton water bottle, Sports Ground, in *Disposal review*).

To demo disposal without waiting 60 days:
1. Set a stored test item's *Found date* to more than 60 days ago.
2. In Flow Designer, open the retention flow and click **Test**.
3. The item moves to *Disposal review*, and an approval appears for the Desk Staff group.

## 5. Optional: Virtual Agent topic ("I lost something")

The ServiceNow SDK used here can't create Virtual Agent topics, so this one is built by hand in the free Virtual Agent Designer (about 15 minutes):

1. Go to **Conversational Interfaces → Virtual Agent → Designer** and choose **Create** → **Topic**, named "Report a lost item".
2. Add these nodes:
   - **Text input:** "What did you lose?"
   - **Static choice:** category, using the same values as the *Category* field.
   - **Reference choice:** *Location*, from table `x_2334487_lost_and_location`.
   - **Date/time input:** "When did you last see it?"
3. Add a **Create record** utility on `x_2334487_lost_and_lost_item`:
   - *Reporter* = the current user
   - *State* = Open
   - the other fields from the inputs above
4. Add a **Response:** "Report ${number} filed. We will email you when a match is found."
5. Publish it, then add the Virtual Agent chat widget to the portal, or use the platform chat.

The business rules and the AI step run on that record exactly as they do for portal reports.

## 6. Instance test checklist

Items marked [x] were run on the instance on 2026-12-06 (results noted). The rest have not been run yet. Mark each one only after you have actually done it.

- [x] Registration: invalid email, weak password, bad phone, bad college ID and a duplicate request are each rejected with a clear message. (Wrong domain not run: no domain is set.)
- [x] Registration: a valid sign-up creates an inactive user and shows the request number and sign-in name. Approving activates it, adds it to the Students group and creates the "account is active" email. Rejecting creates the rejection email.
- [ ] Sign in as a newly approved student (checks the password set at registration).
- [ ] A WhatsApp lost report from an unknown number creates a report with no reporter and a reply containing the registration link. Registering with that number links the report.
- [ ] A rule-only rescore below 30 closes the open suggestion as *Superseded*.
- [ ] Rejecting a claim restores the other suggestions that were superseded for that item.
- [x] Withdrawing an open lost report works; a second withdraw and someone else's report are refused. (Closing of its suggestions not checked: the test report had none.)
- [ ] Portal date and time entries are saved in your time zone. Future dates are rejected.
- [x] Disposal approval: moving an item to Disposal review creates an approval for the Desk group. (Tested by setting the state; the daily scheduled flow itself was not run.)
  - [x] Approve (Desk console button): state Disposed, *Disposed on* is set, and a custody entry is written.
  - [x] Reject ("Keep item"): state Stored, retention is extended by 30 days, and a custody entry is written.
- [x] Desk console: lookup by number and short number, "not found" message, Confirm drop-off and disposal method all work.
- [x] The label page renders the item and its Code 39 barcode. (Printing and scanning with a real scanner not run.)
- [ ] The label prints, and a barcode scanner (or a phone scanning app) reads the item number.
- [ ] With the AI on and a photo attached, the match shows *Rule-based + AI*. ID card photos are never sent.
- [ ] Desk console figures match the lists (open the list views to compare).

Run on 2026-12-07:

- [x] ATF *Lost & Found: lost report to returned custody*: passed, 15 of 15 steps.
- [x] *Report a lost item* submitted as `lf.student`: LOST0001053, reporter set, state Open.
- [x] *Hand in a found item* submitted as `lf.staff`: FOUND0001067, state Stored (desk user), storage Lost and Found Office, group Desk Staff. A suggestion scored 98.
- [x] `match.high` fired (parm1 98) and processed; the student and desk emails were generated.
- [x] `claim.approved` fired for CLM0001060 (parm1 claimant, parm2 approver); the claimant email was generated; the found item went to Handover pending with a *Released* custody entry.
- [x] `item.disposal_review` fired for FOUND0001068 (parm1 recycle). No desk email: the admin triggered it and is the group's only member, and notifications skip the event creator.
- [x] A student can read all three help articles.
- [ ] The catalog date check refuses a future date (client script; not run in a browser).
- [ ] A `Lost: <item>` email creates a lost report (email receiving is off on the PDI).
- [ ] Data policies refuse a REST update that approves a claim without an approver.
- [ ] The student portal home shows the Help list.
- [x] (2026-12-09) Dashboard *Lost & Found Desk*: single scores 28 / 3 / 3 match the lists; all six report widgets render, the disposal list shows FOUND0001068.

## 7. Known limits

- **AI:** free-tier limits are low. When the AI fails, matching simply uses the rule-based scores. AI reasons are short and can be wrong, which is why staff still decide.
- **Sign-up link:** the registration page is reached by direct link (posters, WhatsApp replies). The standard login page has no "Register" link, because changing it means cloning the built-in login widget.
- **Response targets:** "overdue" is a target (default 4 hours, set by `x_2334487_lost_and.review.target_hours`) rather than a ServiceNow SLA. SLAs need task-based tables, and these tables are not task-based.
- **Disposal period:** the 60-day threshold is set inside the flow. Change it in Flow Designer.
- **Help article numbers** are blank, because the app install does not number records. The links still work.
