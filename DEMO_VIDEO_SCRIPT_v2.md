# Video script v2: Campus Lost & Found with AI Matching

Team HackNow squad, problem statement 15. The final video must be under 10 minutes.

## Running order

| Part | Target | Who |
|---|---|---|
| 1. Intro | 0:00 to 0:30 | Purna Durga Praveen Doddi (lead) |
| 2. Scenario (already shot) | 0:30 to 3:30 | All |
| 3. PPT | 3:30 to 6:30 | 6 speakers, about 30 seconds each |
| 4. Demo on the instance | 6:30 to 9:30 | Sudarshanam Dhanush |
| 5. Thank you | 9:30 to 9:50 | Purna Durga Praveen Doddi |

Aim for 9:30 to 9:50 in total, so the final edit stays under 10 minutes. If the scenario runs long, cut it rather than the demo.

Speaking pace is about 2.5 words per second: 30 seconds is about 75 words.

Note: the guidelines say to spend about 70 percent of the runtime on the demo, and judges score Completeness and User Experience. If the edit allows, give the demo any spare seconds.

## Fix the deck before recording

- Slides 1 and 13: "56 automated tests" → **65 unit tests plus 1 ATF test on the instance (15 of 15 steps passed)**.
- Slide 6: "24 business rules" → **26**. Add: Service Catalog, events, data policies, Knowledge base, the **Desk workspace** (Next Experience) with the Platform Analytics dashboard as its home page, ATF.
- Slides 1 and 3: add **Report by chat** on the portal, and the Service Catalog as another way to report. Do not claim email reporting: it was never run on the instance.
- Slide 10: replace the placeholder "Paste the Lost & Found Desk dashboard screenshot here" with a screenshot.
- Slides 7 to 10 ("In the instance"): show each for a few seconds at most, or skip them. The demo shows the same screens live.

## Part 1: intro (30 seconds). Purna Durga Praveen Doddi

> Hello, we are team HackNow squad, and we worked on problem statement 15: campus lost and found. I am Praveen, the team lead, with Sai Santhosh, Niharika, Haneesha, Bhargavi and Dhanush. Let us first show you what happens on our campus today when something is lost.

## Part 2: scenario (3 minutes)

Already shot. End it on a clear line that leads into the slides, for example:
> "There has to be a better way." Cut to slide 2.

## Part 3: PPT (3 minutes)

**Slide 2, the problem. Dathi Sai Santhosh, 30 seconds**
> What you just saw happens every week. A lost item lives in an email, a desk register and a spreadsheet. The owner writes "black Samsung", the finder writes "dark mobile", and nobody compares the two. There is no proof of ownership, no record of who held the item, and unclaimed items pile up at the desk with no rule for what happens to them.

**Slides 3 and 4, solution and workflow. Lakshmi Niharika Sunkara, 30 seconds**
> We built one ServiceNow app for the whole journey. A student reports a lost item from the portal, by answering a short chat, or from the Service Catalog or WhatsApp. When the desk logs a found item, the app scores it against every open report. The desk reviews the match, the owner claims with proof, the desk approves, and the handover is written to a custody log that nobody can edit.

**Slide 5, matching engine. Haneesha Challagolla, 30 seconds**
> Every pair gets a matching score from 0 to 100, and every point is explained: category, brand, colour, place, date and description. If the brand or colour contradicts, the score is capped. 75 and above is a high match. An optional AI step can re-rank the candidates without seeing any names or phone numbers, and if the AI fails, the rule score stays.

**Slide 6, architecture. Kurakula Siva Bhargavi, 30 seconds**
> Everything is built from standard ServiceNow features: Service Portal and Service Catalog, 26 business rules, Flow Designer, named events with email notifications, roles and ACLs, data policies, a Knowledge base for help articles, a desk workspace with a Platform Analytics dashboard, and an automated ATF test that runs the whole path on the instance.

**Slides 11 and 12, trust and impact. Sudarshanam Dhanush, 30 seconds**
> We built it to be safe for ID cards and phones. No one can approve their own claim. Owners prove ownership before they see the item's photo. Every movement is logged with who and when. And for the first time, the college can measure its recovery rate and how long it takes to return an item.

**Slide 13, quality and next steps. Purna Durga Praveen Doddi, 30 seconds**
> We tested it with 65 automated tests and an ATF test on the instance that passed all 15 steps. Next, we will move the reporting chat onto ServiceNow Virtual Agent, move the AI step to ServiceNow's Generative AI Controller, and add SLAs so every claim is verified within two working days. Now Dhanush will show it working.

## Part 4: demo (3 minutes). Sudarshanam Dhanush

One story that matches the scenario: a lost black Redmi phone. Every click, label and link is in `DEMO_RECORDING_WALKTHROUGH.md`; this part is the timing and the lines to say. The whole path was clicked through on the instance on 2026-12-09. Do one dry run with another item first.

What to show: the **portal** for the student and the desk, and the **Desk workspace** for the numbers. Do not open the Service Catalog or Platform Analytics separately.

**Before recording**
- Wake the instance 15 minutes early. Zoom the browser to 110 to 125%. Close every other tab.
- Window A (private): signed in as the student (`lf.student`), on https://dev502183.service-now.com/lost_found
- Window B: signed in as `admin`, on the same page. Not `lf.staff`: staff cannot open the Desk workspace.

**1. Student reports it by chat (30 seconds). Window A**
**Report by chat** → **I lost something** → "Black Redmi Note 13" → **Phone** → "Redmi" → "Black" → **Block B Canteen** → **About an hour ago** → details "Cracked top-left corner, blue back cover" → **Send** → **Submit report**. Read out the LOST number.
> "The student answers one question at a time, and the report is filed in under a minute."

Pick **About an hour ago**, not **Just now**: a found time more than an hour before the last-seen time caps the score at 49.

**2. Desk logs the found phone (30 seconds). Window B**
Left menu **Log found / lost** (opens on the found item form) → title "Redmi phone, black, blue cover" → click **Phone** (Laptop is pre-selected) → Redmi, Black, details → location *Block B Canteen* → found date and time: today, now → **Log found item**.
> "The finder hands the phone in at the desk. As soon as the desk saves it, the app checks every open lost report."

**3. The match and its score (40 seconds). Window B**
Left menu **Match suggestions** → **click the new pair at the top** (the right panel starts on an older pair) → point at the table of points → **Accept match** → **OK**.
> "The words are different, but the app found the pair and explains every point of the score. The desk decides, not the machine."

The panel says *Scored by rules only*, so do not call this match AI.

**4. Claim with proof (25 seconds). Window A**
**Refresh** → **My matches** → **Claim this item** → proof "Lock screen shows my sister at Charminar; IMEI ends in 4417" → **Submit claim**. Read out the CLM number.
> "The owner proves it with something only they know. The photo stays hidden until the desk approves."

**5. Approve and hand over (35 seconds). Window B**
Left menu **Claims** → **Submitted** filter → **Approve** → **OK** → **All** → **Complete Handover** → **OK** → left menu **Custody log**: the top four rows are Returned, Released, Stored, Received.
> "Nobody can edit this log. We know who held the phone at every step."

**6. The desk at a glance (20 seconds). Window B**
Open https://dev502183.service-now.com/x/2334487/lost-found-desk/home and wait for the charts.
> "In the ServiceNow workspace the desk sees what is waiting at a glance, and what has been stuck for more than two days."

## Part 5: thank you (20 seconds). Purna Durga Praveen Doddi

> Thank you to KPMG and ServiceNow for this hackathon, to our mentors for their guidance, and to the judges for their time. Campus Lost and Found: report once, matched in seconds, returned with proof.

## Things not to say or show

- Do not say "100% accurate", "AI-powered" or "fully automatic". The desk always decides, and the AI step is optional.
- Do not open the Desk workspace as `lf.staff` (Access Denied). Use `admin`.
- Do not linger on the **All** claims list: older test claims there have messy proof text. Use the **Submitted** filter.
- Do not call Report by chat "Virtual Agent" or "AI". It is a guided chat on the portal.
- Do not show reporting by email. It was never run on the instance.
- Do not say emails are delivered. They are created on the instance; delivery needs an SMTP account.
