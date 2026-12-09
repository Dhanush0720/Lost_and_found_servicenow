# Manual steps on the instance

Things the ServiceNow SDK in this project (4.14.2) cannot create, or settings that belong to the instance rather than the app. Each step was checked against the SDK documentation (`now-sdk explain`) before deciding it is manual.

## 1. Virtual Agent topic "Report a lost item"

The SDK has no API for Virtual Agent topics, and the *Glide Virtual Agent* plugin (`com.glide.cs.chatbot`) is not active on the development PDI (checked 2026-12-09). Not built; untested.

1. **Activate the plugin.** System Definition → Plugins → search "Glide Virtual Agent" → Activate. On a PDI this takes a few minutes.
2. **Create the topic.** Conversational Interfaces → Virtual Agent → Designer → **Create** → **Topic**.
   - Name: `Report a lost item`. Application: *Lost and Found with AI Matching*.
   - Keywords / description: "I lost something", "lost my phone", "report lost item".
3. **Add the nodes, in this order:**
   1. **Text input** `item_title`: "What did you lose? For example: black Samsung Galaxy S23."
   2. **Static choice** `category`: ID Card, Laptop, Wallet, Book, Accessory, Phone, Keys, Bag, Other (values `id_card`, `laptop`, `wallet`, `book`, `accessory`, `phone`, `keys`, `bag`, `other`).
   3. **Text input** `colour`: "What colour is it?" (optional).
   4. **Reference choice** `location`: table `x_2334487_lost_and_location`, display field *Name*: "Where did you last see it?"
   5. **Date/time input** `last_seen`: "When did you last see it?"
   6. **Text input** `details`: "Anything that helps us recognise it? Keep one detail to yourself; you will need it to claim."
4. **Create record utility** on `x_2334487_lost_and_lost_item`: `item_title`, `category`, `colour`, `last_seen_location` = location, `last_seen_date` = last_seen, `description` = details, `reporter` = the current user, `state` = Open.
5. **Response:** "Report ${number} is filed. The desk checks every item that is handed in against it, and you will get an email if there is a likely match."
6. **Publish** the topic. Test it in the Virtual Agent test window as a user with the student role.
7. **Portal (optional):** add the Virtual Agent chat widget to the `/lost_found` home page in Service Portal Designer.

The matching, desk routing and events run on the record exactly as for portal reports.

## 2. Lost reports by email

The inbound action is in the app; receiving email is an instance setting. Email receiving was off on the PDI on 2026-12-07.

1. System Properties → Email Properties → turn on **Email receiving**.
2. System Mailboxes → Administration → Email Accounts: check that an inbound account is active. On a PDI the instance address is `<instance>@service-now.com`.
3. Send from the address on a student's account, subject `Lost: blue Wildcraft backpack`, the description in the body.
4. Check **System Mailboxes → Received** and the new lost report.

## 3. Desk group members

Notifications skip the user who caused them. If `admin` is the only member of *Lost & Found - Desk Staff*, desk emails for changes made by `admin` are not created. User Administration → Groups → *Lost & Found - Desk Staff* → add the real desk staff (for the demo, `lf.staff`).

## 4. ATF

System Properties → set `sn_atf.runner.enabled` to `true` (done on the PDI on 2026-12-07).

## 5. Workspace access for desk users

The *Lost & Found Desk* workspace (`/now/lost-found-desk/home`) is in the app. Next Experience workspaces normally also need the `canvas_user` role. If a desk user (staff role) gets a "no access" page, add `canvas_user` to that user or to the staff role.

## 6. Workspace shows "Page not found" (open issue)

On the PDI (2026-12-09) `/now/lost-found-desk/home` shows "Page not found" for `admin`, although every workspace record from the app is installed and the out-of-box Asset Workspace opens. A server cache flush (`cache.do`) did not help. Things still to try, in order:

1. Open **All → Workspace Experience → Administration → All Workspaces** (or the `sys_ux_page_registry` list), open *Lost & Found Desk*, and check that it is listed and active.
2. Open it in UI Builder (`/now/builder/ui/experience/<workspace sys_id>`) and use **Preview** on the home page.
3. Temporarily deactivate the route ACL `lost-found-desk.*` and reload, to rule out route access.
4. If none of these help, create a workspace with the same name in **Workspace Builder** and point its home page at the *Lost & Found Desk* dashboard. The desk lists can be added there from the same conditions as in `src/fluent/workspaces/desk-workspace.now.ts`.

Until then, desk staff use the dashboard (**Platform Analytics → Dashboards → Lost & Found Desk**) and the application menu modules *Found Items for My Group* and *Claims to Verify*.
