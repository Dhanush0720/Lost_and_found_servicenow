# Demo recording walkthrough

What to open, in order, for the 3-minute demo on the PDI. Every link below was opened on 2026-12-09 and loaded. Instance: `https://dev502183.service-now.com`.

The story is one lost phone: a student reports it, the desk logs the found phone, the app suggests the match with a score, the student claims it with proof, the desk hands it over, and the custody log and dashboard show the result.

## 1. Before you press record (15 minutes before)

1. Wake the instance: open https://dev502183.service-now.com and sign in. A sleeping PDI takes a few minutes to start.
2. Set up two browser windows side by side, or two you can switch between:
   - **Window A, student:** a private (incognito) window. Sign in as `lf.student` (Rahul Student) yourself, then open https://dev502183.service-now.com/lost_found
   - **Window B, desk:** a normal window signed in as `admin`. Use `admin`, not `lf.staff`: staff users cannot open the Desk workspace yet (see "Known gaps" below).
3. In both windows set the browser zoom to 110 to 125 percent and close every other tab. In Window B, keep this file's links ready in a text note so you can paste them.
4. Do one full dry run with a different item (for example a "Grey Lenovo laptop charger"), so you know where each button is. Then record with the phone below. Each run creates new records, which is fine.
5. Decide the item and use the same words every time:
   - Lost: **Black Redmi Note 13**, Phone, brand Redmi, colour Black, Block B Canteen, details "Cracked top-left corner, blue back cover".
   - Found: **Redmi phone, black, blue cover**, Phone, Redmi, Black, Block B Canteen, details "Black phone in a blue cover, screen cracked at one corner".
   - Claim proof: "Lock screen shows my sister at Charminar; IMEI ends in 4417".

No existing record clashes with a Redmi phone: the only phone in storage is a blue OnePlus from the Cafeteria.

## 2. The recording, step by step

### Step 1. Student reports the lost phone by chat (30 seconds). Window A

Open: https://dev502183.service-now.com/lost_found

1. Click **Report by chat** (bottom right).
2. Click **I lost something**.
3. Type "Black Redmi Note 13", press Enter.
4. Click **Phone**. Type "Redmi", Enter. Type "Black", Enter.
5. Click **Block B Canteen**. Click **Just now** (do not use the date picker: "Just now" is faster and was tested).
6. Type the details and click **Send**. The chat shows a summary.
7. Click **Submit report**. Read out the number it shows, for example LOST0001057.

Say: "The student answers one question at a time. No form, no login to a separate system. The report is filed in under a minute."

### Step 2. Desk logs the found phone (25 seconds). Window B

Open: https://dev502183.service-now.com/lost_found (as admin it opens on **Desk overview**)

1. In the left menu click **Log found / lost**. It opens on **Found item form**.
2. Fill in the found item from section 1. For **Found date and time**, pick today and a time a few minutes ago. Leave **Storage desk** as it is.
3. Click **Log found item**. The banner says the item was recorded in desk custody.

Say: "The finder hands the phone in at the desk. As soon as the desk saves it, the app compares it with every open lost report."

You can also use **Report by chat** here and choose **I found something**: as desk staff the item goes straight into custody.

### Step 3. The match and its score (40 seconds). Window B

1. In the left menu click **Match suggestions**.
2. Click the new pair at the top: Black Redmi Note 13 with the Redmi phone. In the dry run on 2026-12-09 the same kind of pair scored **100, High**.
3. Show the side-by-side table: category, brand, colour, location, date and description, each with its points.
4. Click **Accept match**.

Say: "The titles are worded differently, but the app still found the pair and explains every point of the score. The desk decides, not the machine."

The scoring method shows **Rule-based**. Do not call it AI unless the match says *Rule-based + AI*.

### Step 4. Student claims with proof (25 seconds). Window A

1. Refresh the page. Click **My matches**.
2. On the Redmi match click **Claim**.
3. Type the proof from section 1 (at least 20 characters). Click **Submit claim**. Read out the claim number (CLM...).

Say: "The owner proves it with something only they know. Until the desk approves, the student sees only a masked match."

### Step 5. Desk approves and hands over (40 seconds). Window B

1. Refresh. In the left menu click **Claims**.
2. On the new claim click **Approve**, then (after "checking the student's ID") click **Complete Handover**.
3. In the left menu click **Custody log**, or open the log for this item only:
   `https://dev502183.service-now.com/x_2334487_lost_and_custody_log_list.do?sysparm_query=found_item.number%3DFOUND000XXXX%5EORDERBYtimestamp`
   Replace `FOUND000XXXX` with the number from step 2. You will see **Received, Stored, Released, Returned**, each with who did it and when.

Say: "Nobody can edit this log. We know who held the phone at every step."

Optional, 5 seconds: the printable shelf label for the item:
`https://dev502183.service-now.com/lost_found?id=lf_label&sys_id=<found item sys_id>`. Open it from the desk console instead if you prefer: https://dev502183.service-now.com/lost_found?id=lf_desk and type the FOUND number in **Find item by label**.

### Step 6. The desk at a glance (20 seconds). Window B

Open the Desk workspace: https://dev502183.service-now.com/x/2334487/lost-found-desk/home

Its home page is the desk dashboard: Open lost reports, Claims to verify, Claims waiting over 2 days, and the charts by state, category and location.

If the workspace is slow, open the same dashboard in Platform Analytics:
https://dev502183.service-now.com/now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/02a7e935e4c84b1bb242e4e9318dcbca

Say: "The desk sees what is waiting at a glance, and what is stuck for more than two days."

## 3. Spare links, only if you have time

| What | Link |
| --- | --- |
| Desk console (recovery rate, overdue reviews, label search) | https://dev502183.service-now.com/lost_found?id=lf_desk |
| Catalog item "Report a lost item" | https://dev502183.service-now.com/sp?id=sc_cat_item&sys_id=7c8417477da040b99cf66170914c9826 |
| Catalog item "Hand in a found item" | https://dev502183.service-now.com/sp?id=sc_cat_item&sys_id=d70c8d5f44864dfeb3f47545e762a33d |
| All match suggestions (list view) | https://dev502183.service-now.com/x_2334487_lost_and_match_list.do |

All three opened on 2026-12-09. The catalog forms were opened, not submitted, in this check.

## 4. What each role sees (checked 2026-12-09 by impersonation)

| Role | User | Portal opens on | Can do | Blocked from |
| --- | --- | --- | --- | --- |
| Student | `lf.student` | Home ("Lost something?") | Report lost or found, Report by chat, My matches, My claims | Desk console ("Not Found"), Desk workspace ("Access Denied"), other people's reports |
| Staff | `lf.staff` | Match suggestions | Everything at the desk: matches, claims, custody log, desk console, Report by chat (found items go straight into custody) | Desk workspace ("Access Denied", needs `canvas_user`) |
| Security | `lf.security` | Desk overview | Found items, claims, custody log, desk console, Report by chat | Match suggestions and other people's lost reports (by design) |
| Admin | `admin` | Desk overview | Everything, including the Desk workspace | None |

## 5. Known gaps: do not show these

- **Desk workspace for staff:** `lf.staff` gets "Access Denied". Record the workspace as `admin`.
- **Email:** notifications are created on the instance but not delivered (no SMTP account). Inbound email reporting was never run. Do not show either.
- **Report by chat date picker:** the picker itself was not tried by hand; use **Just now** or **About an hour ago**.
- **Mobile layout of the chat:** a fix that keeps the chat button above the phone tab bar is committed but not yet deployed. Record on a desktop-width window.
- Do not say "100% accurate", "AI-powered" or "fully automatic". The desk always decides.

## 6. Records already on the instance

These are left from testing on 2026-12-09. They are realistic and can stay; they also make the dashboard numbers look lived-in.

| Record | What it is |
| --- | --- |
| LOST0001055 | Grey Wildcraft umbrella, lost at the Library, open (filed by chat as admin) |
| FOUND0001069 | Steel water bottle, found by Rahul Student, waiting for drop-off |
| FOUND0001070 | Casio calculator, logged by Priya Staff, in desk custody |
| LOST0001056, FOUND0001071, CLM0001061 | Realme phone dry run: matched at 100, claimed, approved, returned |
