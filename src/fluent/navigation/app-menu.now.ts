import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'

const ALL_ROLES = [
    'admin',
    'x_2334487_lost_and.admin',
    'x_2334487_lost_and.lost_found_admin',
    'x_2334487_lost_and.staff',
    'x_2334487_lost_and.security',
    'x_2334487_lost_and.student',
    'x_2334487_lost_and.auditor',
]
const OPS_ROLES = [
    'admin',
    'x_2334487_lost_and.admin',
    'x_2334487_lost_and.lost_found_admin',
    'x_2334487_lost_and.staff',
    'x_2334487_lost_and.security',
    'x_2334487_lost_and.auditor',
]
const STAFF_ADMIN_ROLES = [
    'admin',
    'x_2334487_lost_and.admin',
    'x_2334487_lost_and.lost_found_admin',
    'x_2334487_lost_and.staff',
    'x_2334487_lost_and.auditor',
]
const ADMIN_ONLY_ROLES = [
    'admin',
    'x_2334487_lost_and.admin',
    'x_2334487_lost_and.lost_found_admin',
]

// Application Menu
const lostAndFoundMenu = ApplicationMenu({
    $id: Now.ID['lost_and_found_menu'],
    title: 'Lost and Found',
    hint: 'Lost and Found property management',
    description: 'Report lost items, log found items, manage matches and claims',
    roles: ALL_ROLES,
    active: true,
})

// Module: Lost & Found Portal (Self-Service & Role-Based Dashboard)
Record({
    $id: Now.ID['module_portal'],
    table: 'sys_app_module',
    data: {
        title: 'Lost & Found Portal',
        application: lostAndFoundMenu,
        link_type: 'DIRECT',
        query: 'lost_found',
        hint: 'Open role-based Lost & Found portal and monitoring dashboard',
        roles: ALL_ROLES,
        active: true,
        order: 50,
    },
})

// Module: Lost Items
Record({
    $id: Now.ID['module_lost_items'],
    table: 'sys_app_module',
    data: {
        title: 'Lost Items',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_lost_item',
        hint: 'View lost item reports',
        roles: STAFF_ADMIN_ROLES,
        active: true,
        order: 100,
    },
})

// Module: Found Items
Record({
    $id: Now.ID['module_found_items'],
    table: 'sys_app_module',
    data: {
        title: 'Found Items',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_found_item',
        hint: 'View found item records in custody',
        roles: OPS_ROLES,
        active: true,
        order: 200,
    },
})

// Module: Match Suggestions
Record({
    $id: Now.ID['module_match_suggestions'],
    table: 'sys_app_module',
    data: {
        title: 'Match Suggestions',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_match',
        hint: 'View AI match suggestions between lost and found items',
        roles: STAFF_ADMIN_ROLES,
        active: true,
        order: 300,
    },
})

// Module: Claims
Record({
    $id: Now.ID['module_claims'],
    table: 'sys_app_module',
    data: {
        title: 'Claims',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_claim',
        hint: 'Verify ownership claims and handovers',
        roles: OPS_ROLES,
        active: true,
        order: 400,
    },
})

// Module: Custody Log
Record({
    $id: Now.ID['module_custody_log'],
    table: 'sys_app_module',
    data: {
        title: 'Custody Log',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_custody_log',
        hint: 'View custody audit log entries',
        roles: OPS_ROLES,
        active: true,
        order: 500,
    },
})

// Module: Locations
Record({
    $id: Now.ID['module_locations'],
    table: 'sys_app_module',
    data: {
        title: 'Locations',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_location',
        hint: 'Manage campus locations and drop desks',
        roles: ADMIN_ONLY_ROLES,
        active: true,
        order: 600,
    },
})



// Module: Desk Console (KPIs, registrations, label lookup, disposal review)
Record({
    $id: Now.ID['module_desk_console'],
    table: 'sys_app_module',
    data: {
        title: 'Desk Console',
        application: lostAndFoundMenu,
        link_type: 'DIRECT',
        query: 'lost_found?id=lf_desk',
        hint: 'Desk KPIs, registration approvals, label lookup and disposal review',
        roles: OPS_ROLES,
        active: true,
        order: 60,
    },
})

// Module: Registration Requests
Record({
    $id: Now.ID['module_registrations'],
    table: 'sys_app_module',
    data: {
        title: 'Registration Requests',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_registration',
        filter: 'state=pending',
        hint: 'Self-registrations waiting for desk approval',
        roles: STAFF_ADMIN_ROLES,
        active: true,
        order: 700,
    },
})

// Module: Disposal Review
Record({
    $id: Now.ID['module_disposal_review'],
    table: 'sys_app_module',
    data: {
        title: 'Disposal Review',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_found_item',
        filter: 'state=disposal_review',
        hint: 'Unclaimed items past retention awaiting disposal approval',
        roles: OPS_ROLES,
        active: true,
        order: 710,
    },
})

// Both queues use the out-of-box "One of My Groups" dynamic filter (sys_filter_option_dynamic d6435e96...), so each desk sees its own group's work

// Module: Found items in my group's custody
Record({
    $id: Now.ID['module_queue_found_items'],
    table: 'sys_app_module',
    data: {
        title: 'Found Items for My Group',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_found_item',
        filter: 'assignment_groupDYNAMICd6435e965f510100a9ad2572f2b47744^stateINpending_dropoff,stored,matched,handover_pending,disposal_review',
        hint: 'Items waiting for drop-off, in storage or waiting for handover, routed to your group',
        roles: OPS_ROLES,
        active: true,
        order: 210,
    },
})

// Module: Claims my group has to verify
Record({
    $id: Now.ID['module_queue_claims'],
    table: 'sys_app_module',
    data: {
        title: 'Claims to Verify',
        application: lostAndFoundMenu,
        link_type: 'LIST',
        name: 'x_2334487_lost_and_claim',
        filter: 'assignment_groupDYNAMICd6435e965f510100a9ad2572f2b47744^verification_stateINsubmitted,approved',
        hint: 'Submitted claims to check and approved claims waiting for handover, routed to your group',
        roles: OPS_ROLES,
        active: true,
        order: 410,
    },
})
