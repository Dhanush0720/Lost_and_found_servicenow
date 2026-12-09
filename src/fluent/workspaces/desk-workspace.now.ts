import '@servicenow/sdk/global'
import { Acl, Applicability, UxListMenuConfig, Workspace } from '@servicenow/sdk/core'
import { roleAdmin, roleStaff, lostFoundAdmin } from '../security/roles.now'

const deskApplicability = Applicability({
    $id: Now.ID['ws_desk_applicability'],
    name: 'Lost & Found desk',
    description: 'Desk staff, Lost & Found admins and app admins.',
    roles: [roleStaff, lostFoundAdmin, roleAdmin],
})

const deskLists = UxListMenuConfig({
    $id: Now.ID['ws_desk_list_config'],
    name: 'Lost & Found Desk lists',
    categories: [
        {
            $id: Now.ID['ws_cat_found'],
            title: 'Found items',
            order: 10,
            lists: [
                {
                    $id: Now.ID['ws_list_found_dropoff'],
                    title: 'Awaiting drop-off',
                    order: 10,
                    table: 'x_2334487_lost_and_found_item',
                    condition: 'state=pending_dropoff^ORDERBYfound_date',
                    columns: 'number,item_title,category,found_location,found_date,logged_by',
                    applicabilities: [{ $id: Now.ID['ws_app_found_dropoff'], applicability: deskApplicability }],
                },
                {
                    $id: Now.ID['ws_list_found_stored'],
                    title: 'In storage',
                    order: 20,
                    table: 'x_2334487_lost_and_found_item',
                    condition: 'state=stored^ORDERBYfound_date',
                    columns: 'number,item_title,category,found_location,found_date,storage_location',
                    applicabilities: [{ $id: Now.ID['ws_app_found_stored'], applicability: deskApplicability }],
                },
                {
                    $id: Now.ID['ws_list_found_my_group'],
                    title: 'For my group',
                    order: 30,
                    table: 'x_2334487_lost_and_found_item',
                    condition:
                        'assignment_groupDYNAMICd6435e965f510100a9ad2572f2b47744^stateNOT INreturned,disposed,closed^ORDERBYDESCsys_created_on',
                    columns: 'number,item_title,category,state,found_location,assignment_group',
                    applicabilities: [{ $id: Now.ID['ws_app_found_my_group'], applicability: deskApplicability }],
                },
                {
                    $id: Now.ID['ws_list_found_disposal'],
                    title: 'Disposal review',
                    order: 40,
                    table: 'x_2334487_lost_and_found_item',
                    condition: 'state=disposal_review^ORDERBYdisposal_flagged_on',
                    columns: 'number,item_title,category,disposal_method,disposal_flagged_on',
                    applicabilities: [{ $id: Now.ID['ws_app_found_disposal'], applicability: deskApplicability }],
                },
            ],
        },
        {
            $id: Now.ID['ws_cat_matches'],
            title: 'Matches',
            order: 20,
            lists: [
                {
                    $id: Now.ID['ws_list_matches_suggested'],
                    title: 'To review',
                    order: 10,
                    table: 'x_2334487_lost_and_match',
                    condition: 'status=suggested^ORDERBYDESCconfidence_score',
                    columns: 'lost_item,found_item,confidence_score,band,scoring_method',
                    applicabilities: [{ $id: Now.ID['ws_app_matches_suggested'], applicability: deskApplicability }],
                },
            ],
        },
        {
            $id: Now.ID['ws_cat_claims'],
            title: 'Claims',
            order: 30,
            lists: [
                {
                    $id: Now.ID['ws_list_claims_verify'],
                    title: 'To verify',
                    order: 10,
                    table: 'x_2334487_lost_and_claim',
                    condition: 'verification_state=submitted^ORDERBYsys_created_on',
                    columns: 'number,claimant,found_item,desk_override,sys_created_on',
                    applicabilities: [{ $id: Now.ID['ws_app_claims_verify'], applicability: deskApplicability }],
                },
                {
                    $id: Now.ID['ws_list_claims_handover'],
                    title: 'Approved, awaiting handover',
                    order: 20,
                    table: 'x_2334487_lost_and_claim',
                    condition: 'verification_state=approved^ORDERBYreviewed_on',
                    columns: 'number,claimant,found_item,approver,reviewed_on',
                    applicabilities: [{ $id: Now.ID['ws_app_claims_handover'], applicability: deskApplicability }],
                },
            ],
        },
        {
            $id: Now.ID['ws_cat_lost'],
            title: 'Lost reports',
            order: 40,
            lists: [
                {
                    $id: Now.ID['ws_list_lost_open'],
                    title: 'Open',
                    order: 10,
                    table: 'x_2334487_lost_and_lost_item',
                    condition: 'state=open^ORDERBYDESCsys_created_on',
                    columns: 'number,item_title,category,last_seen_location,last_seen_date,reporter',
                    applicabilities: [{ $id: Now.ID['ws_app_lost_open'], applicability: deskApplicability }],
                },
            ],
        },
    ],
})

export const workspaceDesk = Workspace({
    $id: Now.ID['ws_lost_found_desk'],
    title: 'Lost & Found Desk',
    path: 'lost-found-desk',
    tables: [
        'x_2334487_lost_and_found_item',
        'x_2334487_lost_and_lost_item',
        'x_2334487_lost_and_match',
        'x_2334487_lost_and_claim',
        'x_2334487_lost_and_custody_log',
    ],
    listConfig: deskLists,
})

Acl({
    $id: Now.ID['ws_lost_found_desk_route'],
    localOrExisting: 'Existing',
    type: 'ux_route',
    operation: 'read',
    roles: [roleStaff, lostFoundAdmin, roleAdmin],
    name: 'lost-found-desk.*',
})
