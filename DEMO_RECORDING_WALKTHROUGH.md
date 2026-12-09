# Demo recording walkthrough

What to open, in order, for the 3-minute demo on the PDI. Instance: `https://dev502183.service-now.com`.

Every step below was clicked through on 2026-12-09 with a "Blue Skybags backpack": the student reported it by chat (LOST0001057), admin logged it with the found-item form (FOUND0001072), the match scored 100, the student claimed it (CLM0001062), admin approved and completed the handover, and the custody log showed all four events. Every link was opened on the same day.

## 1. What to show, and what to leave out

There are three places that look alike. Show one of each kind, not all of them.

| Question | Show this | Why | Leave out |
| --- | --- | --- | --- |
| How does a student report? | The **portal** (`/lost_found`) with **Report by chat** | It is the student's real front door, it is quick on camera, and the chat is the newest feature | The Service Catalog forms. They create the same records. Mention them in one sentence ("also available in the ServiceNow Service Catalog") or show them on a PPT slide |
| How does the desk log a found item? | The **portal**, left menu **Log found / lost** | Same screen the desk uses all day; the match appears straight after | Quick hand-in (it only takes a category and a note, so the match is weaker) |
| Where does the desk see the numbers? | The **Desk workspace** (`/x/2334487/lost-found-desk/home`) | It is native Next Experience, its home page *is* the Platform Analytics dashboard, and it has the desk lists on the left. One screen shows both | Opening Platform Analytics separately (same dashboard twice) and the portal's own *Desk overview* page beyond the few seconds it is on screen in step 2 |

In short: **portal for people, workspace for the desk's numbers.**

## 2. How the process works

```mermaid
flowchart TD
    A[Student loses an item] --> B[Reports it on the portal<br/>chat, form, catalog or WhatsApp]
    B --> C[(Lost report: Open)]
    D[Someone finds an item] --> E{Who logs it?}
    E -- Student or staff member --> F[(Found item: Waiting for drop-off)]
    F --> G[Desk confirms it has the item]
    E -- Desk staff or security --> H
    G --> H[(Found item: Stored<br/>custody log: Received, Stored)]
    H --> I[Scoring engine compares it with every open lost report<br/>description 30, category 20, brand 15, colour 15, location 10, date 10]
    C --> I
    I --> J[Match suggestion with score and band<br/>High, Medium, Low]
    J --> K{Desk reviews the side-by-side}
    K -- Reject --> L[Suggestion closed]
    K -- Accept --> M[(Both items: Matched<br/>owner told to claim)]
    M --> N[Student claims with proof only the owner knows]
    N --> O{Desk verifies the proof}
    O -- Reject --> P[Claim rejected]
    O -- Approve --> Q[Custody log: Released]
    Q --> R[Desk checks college ID and hands it over]
    R --> S[(Claim: Completed<br/>Lost report and found item: Returned<br/>custody log: Returned)]
    H -- Nobody claims it in time --> T[Disposal review by the desk]
```

The custody log is written at every step that changes who holds the item, and nobody can edit it afterwards.

## 3. Before you press record (15 minutes before)

1. Wake the instance: open https://dev502183.service-now.com and sign in. A sleeping PDI takes a few minutes.
2. Two browser windows:
   - **Window A, student:** a private (incognito) window. Sign in as `lf.student` (Rahul Student), then open https://dev502183.service-now.com/lost_found
   - **Window B, desk:** a normal window signed in as `admin`. Use `admin`, not `lf.staff`: staff get "Access Denied" on the Desk workspace.
3. Zoom both windows to 110 to 125 percent. Close every other tab.
4. Do one full dry run with a different item, then record with the phone below. Every run creates new records; that is fine.
5. Use these words every time:
   - Lost: **Black Redmi Note 13**, Phone, brand Redmi, colour Black, Block B Canteen, details "Cracked top-left corner, blue back cover".
   - Found: **Redmi phone, black, blue cover**, Phone, Redmi, Black, Block B Canteen, details "Black phone in a blue cover, screen cracked at one corner".
   - Claim proof: "Lock screen shows my sister at Charminar; IMEI ends in 4417".

## 4. The recording, step by step

### Step 1. Student reports the lost phone by chat (30 seconds). Window A

Open: https://dev502183.service-now.com/lost_found

1. Click **Report by chat** (bottom right).
2. Click **I lost something**.
3. Type "Black Redmi Note 13", press Enter.
4. Click **Phone**. Type "Redmi", Enter. Type "Black", Enter.
5. Click **Block B Canteen**. Click **About an hour ago**.
6. Type the details and click **Send**. The chat shows a summary to check.
7. Click **Submit report**. Read out the LOST number.

Say: "The student answers one question at a time and the report is filed in under a minute."

Use **About an hour ago**, not **Just now**. The scoring treats a found time more than an hour *before* the last-seen time as a conflict and caps the score at 49. "About an hour ago" for the loss and the current time for the find (step 2) is always safe.

### Step 2. Desk logs the found phone (30 seconds). Window B

Open: https://dev502183.service-now.com/lost_found (as admin it opens on *Desk overview*)

1. In the left menu click **Log found / lost**. It opens on **Found item form**.
2. Type the **Item title**.
3. Click **Phone**. **Laptop is pre-selected**, so this click matters.
4. Type **Brand**, **Colour** and **Description**.
5. **Found location**: choose *Block B Canteen (Food Court Zone)*.
6. **Found date and time**: click the calendar, pick today and the current time.
7. Leave **Storage desk** as it is. Click **Log found item**. The banner says the item was recorded in desk custody.

Say: "The finder hands the phone in at the desk. As soon as the desk saves it, the app compares it with every open lost report."

### Step 3. The match and its score (40 seconds). Window B

1. In the left menu click **Match suggestions**.
2. **Click the new pair at the top of the list.** The right-hand panel first shows whichever pair it showed last time, so the click matters. In the test the new pair scored **100/100, High confidence**.
3. Point at the table: description 30, category 20, brand 15, colour 15, location 10, date 10, each with what the student wrote and what the desk logged.
4. Click **Accept match**. A browser box asks "Accept this match?". Click **OK**.

Say: "The words are different, but the app found the pair and explains every point. The desk decides, not the machine."

The panel says *Scored by rules only*. Do not call it AI.

The dates in the table use the instance's time zone (US Pacific), so they can show yesterday's date. That is expected.

### Step 4. Student claims with proof (25 seconds). Window A

1. Click **Refresh** (top of the page), then **My matches**.
2. The first card says **Match accepted** and the score. Click **Claim this item**.
3. **Link your lost report** is already filled in. Type the proof (at least 20 characters). Click **Submit claim**. Read out the CLM number.

Say: "The owner proves it with something only they know. Until the desk approves, the student sees only a masked match."

### Step 5. Desk approves and hands over (40 seconds). Window B

1. In the left menu click **Claims**, then the **Submitted** filter. The filter keeps old test claims off screen.
2. On the new claim click **Approve**. Click **OK** in the browser box.
3. Click **All** (or **Approved**), then **Complete Handover** on the same claim. The box says to check the college ID. Click **OK**.
4. In the left menu click **Custody log**. The top four rows are your phone, newest first: **Returned, Released, Stored, Received**, each with who and when.

Say: "Nobody can edit this log. We know who held the phone at every step."

### Step 6. The desk at a glance (20 seconds). Window B

Open the Desk workspace: https://dev502183.service-now.com/x/2334487/lost-found-desk/home

1. Wait for the charts (about 10 seconds on a PDI). Show the three numbers at the top: Open lost reports, Claims to verify, Claims waiting over 2 days. Then the charts.
2. Optional, 5 seconds: click the list icon on the far left. The desk's own lists open: *Found items: Awaiting drop-off, In storage, For my group, Disposal review*, *Matches: To review*, *Claims: To verify, Approved awaiting handover*, *Lost reports: Open*.

Say: "The desk sees what is waiting at a glance, and what has been stuck for more than two days."

## 5. Spare links, only if you have time

| What | Link |
| --- | --- |
| Desk workspace lists | https://dev502183.service-now.com/x/2334487/lost-found-desk/list |
| Same dashboard in Platform Analytics | https://dev502183.service-now.com/now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/02a7e935e4c84b1bb242e4e9318dcbca |
| Desk console (recovery rate, overdue reviews, label search) | https://dev502183.service-now.com/lost_found?id=lf_desk |
| Catalog item "Report a lost item" | https://dev502183.service-now.com/sp?id=sc_cat_item&sys_id=7c8417477da040b99cf66170914c9826 |
| Catalog item "Hand in a found item" | https://dev502183.service-now.com/sp?id=sc_cat_item&sys_id=d70c8d5f44864dfeb3f47545e762a33d |
| All match suggestions (list view) | https://dev502183.service-now.com/x_2334487_lost_and_match_list.do |

The catalog forms were opened, not submitted, in this check.

## 6. What each role sees (checked 2026-12-09)

| Role | User | Portal opens on | Can do | Blocked from |
| --- | --- | --- | --- | --- |
| Student | `lf.student` | Home ("Lost something?") | Report lost or found, Report by chat, My matches, My claims | Desk console ("Not Found"), Desk workspace ("Access Denied"), other people's reports |
| Staff | `lf.staff` | Match suggestions | Matches, claims, custody log, desk console, Report by chat (found items go straight into custody) | Desk workspace ("Access Denied", needs `canvas_user`) |
| Security | `lf.security` | Desk overview | Found items, claims, custody log, desk console, Report by chat | Match suggestions and other people's lost reports (by design) |
| Admin | `admin` | Desk overview | Everything, including the Desk workspace | None |

## 7. Do not show or say

- The Desk workspace as `lf.staff` (Access Denied). Record it as `admin`.
- Email. Notifications are created but not delivered (no SMTP account); inbound email reporting was never run.
- "100% accurate", "AI-powered", "fully automatic". The desk always decides.
- The **All** claims list for long: older test claims there have messy proof text.

## 8. Records already on the instance

Left from testing on 2026-12-09. They are realistic and can stay.

| Record | What it is |
| --- | --- |
| LOST0001055 | Grey Wildcraft umbrella, lost at the Library, open |
| FOUND0001069 | Steel water bottle, found by Rahul Student, waiting for drop-off |
| FOUND0001070 | Casio calculator, logged by Priya Staff, in desk custody |
| LOST0001056, FOUND0001071, CLM0001061 | Realme phone: matched at 100, claimed, returned |
| LOST0001057, FOUND0001072, CLM0001062 | Blue Skybags backpack (this click-through): matched at 100, claimed, returned |
