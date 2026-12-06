import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Native ServiceNow reports (Reports > View/Run, group "Lost & Found"); add them to a dashboard from the report menu.
const DESK_ROLES = ['x_2334487_lost_and.staff', 'x_2334487_lost_and.lost_found_admin', 'x_2334487_lost_and.admin', 'x_2334487_lost_and.auditor']

Record({
    $id: Now.ID['report_lost_by_state'],
    table: 'sys_report',
    data: {
        title: 'Lost & Found - Lost reports by state',
        table: 'x_2334487_lost_and_lost_item',
        type: 'pie',
        field: 'state',
        aggregate: 'COUNT',
        roles: DESK_ROLES,
        is_published: false,
    },
})

Record({
    $id: Now.ID['report_found_by_category'],
    table: 'sys_report',
    data: {
        title: 'Lost & Found - Found items by category',
        table: 'x_2334487_lost_and_found_item',
        type: 'bar',
        field: 'category',
        aggregate: 'COUNT',
        roles: DESK_ROLES,
        is_published: false,
    },
})

Record({
    $id: Now.ID['report_found_by_location'],
    table: 'sys_report',
    data: {
        title: 'Lost & Found - Found items by location (hot spots)',
        table: 'x_2334487_lost_and_found_item',
        type: 'horizontal_bar',
        field: 'found_location',
        aggregate: 'COUNT',
        roles: DESK_ROLES,
        is_published: false,
    },
})

Record({
    $id: Now.ID['report_match_decisions'],
    table: 'sys_report',
    data: {
        title: 'Lost & Found - Staff match decisions by scoring method',
        table: 'x_2334487_lost_and_match',
        type: 'bar',
        field: 'scoring_method',
        filter: 'statusINaccepted,rejected',
        aggregate: 'COUNT',
        roles: DESK_ROLES,
        is_published: false,
    },
})

Record({
    $id: Now.ID['report_disposal_review'],
    table: 'sys_report',
    data: {
        title: 'Lost & Found - Items in disposal review',
        table: 'x_2334487_lost_and_found_item',
        type: 'list',
        filter: 'state=disposal_review',
        field_list: 'number,item_title,category,found_date,storage_location,disposal_method,disposal_flagged_on',
        roles: DESK_ROLES,
        is_published: false,
    },
})

Record({
    $id: Now.ID['report_registrations'],
    table: 'sys_report',
    data: {
        title: 'Lost & Found - Registrations by state',
        table: 'x_2334487_lost_and_registration',
        type: 'pie',
        field: 'state',
        aggregate: 'COUNT',
        roles: DESK_ROLES,
        is_published: false,
    },
})
