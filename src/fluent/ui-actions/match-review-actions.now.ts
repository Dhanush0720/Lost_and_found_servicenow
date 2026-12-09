import '@servicenow/sdk/global'
import { UiAction } from '@servicenow/sdk/core'
import { roleStaff, lostFoundAdmin, roleAdmin } from '../security/roles.now'

// Native form and list buttons for the desk to decide on a match suggestion.
// The Match Transition Guard business rule still checks every change.

UiAction({
    $id: Now.ID['uia_match_accept'],
    table: 'x_2334487_lost_and_match',
    name: 'Accept match',
    actionName: 'lf_accept_match',
    hint: 'Confirm this found item belongs to the person who reported it lost',
    condition: "current.status == 'suggested'",
    showUpdate: true,
    form: { showButton: true, style: 'primary' },
    list: { showContextMenu: true },
    roles: [roleStaff, lostFoundAdmin, roleAdmin],
    order: 100,
    script: `current.status = 'accepted';
current.update();
action.setRedirectURL(current);`,
})

UiAction({
    $id: Now.ID['uia_match_reject'],
    table: 'x_2334487_lost_and_match',
    name: 'Reject match',
    actionName: 'lf_reject_match',
    hint: 'This found item is not the reported lost item',
    condition: "current.status == 'suggested'",
    showUpdate: true,
    form: { showButton: true, style: 'destructive' },
    list: { showContextMenu: true },
    roles: [roleStaff, lostFoundAdmin, roleAdmin],
    order: 110,
    script: `current.status = 'rejected';
current.update();
action.setRedirectURL(current);`,
})
