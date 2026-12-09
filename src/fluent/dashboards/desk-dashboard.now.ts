import '@servicenow/sdk/global'
import { Dashboard } from '@servicenow/sdk/core'
import { workspaceDesk } from '../workspaces/desk-workspace.now'

// Widgets carry their own data binding; the six charts below repeat the filters and groupings of
// the reports in reports/reports.now.ts, because a dashboard widget cannot point at a sys_report.
export const dashboardDesk = Dashboard({
    $id: Now.ID['dash_lost_found_desk'],
    name: 'Lost & Found Desk',
    description: 'Open lost reports, claims waiting for the desk, and the Lost & Found reports.',
    tabs: [
        {
            $id: Now.ID['dash_desk_tab_today'],
            name: 'Desk',
            widgets: [
                {
                    $id: Now.ID['dash_desk_heading_queue'],
                    component: 'heading',
                    componentProps: { label: 'Waiting for the desk', variant: 'header-secondary', level: '2' },
                    height: 3,
                    width: 48,
                    position: { x: 0, y: 0 },
                },
                {
                    $id: Now.ID['dash_desk_score_open_lost'],
                    component: 'single-score',
                    name: 'Open lost reports',
                    componentProps: {
                        headerTitle: 'Open lost reports',
                        showHeader: true,
                        showBorder: true,
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2334487_lost_and_lost_item',
                                filterQuery: 'state=open',
                                id: 'ds_open_lost',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_open_lost', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 7,
                    width: 16,
                    position: { x: 0, y: 3 },
                },
                {
                    $id: Now.ID['dash_desk_score_claims_to_verify'],
                    component: 'single-score',
                    name: 'Claims to verify',
                    componentProps: {
                        headerTitle: 'Claims to verify',
                        showHeader: true,
                        showBorder: true,
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2334487_lost_and_claim',
                                filterQuery: 'verification_state=submitted',
                                id: 'ds_claims_submitted',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_claims_submitted', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 7,
                    width: 16,
                    position: { x: 16, y: 3 },
                },
                {
                    $id: Now.ID['dash_desk_score_claims_overdue'],
                    component: 'single-score',
                    name: 'Claims waiting over 2 days',
                    componentProps: {
                        headerTitle: 'Claims waiting over 2 days',
                        showHeader: true,
                        showBorder: true,
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2334487_lost_and_claim',
                                filterQuery: 'verification_state=submitted^sys_created_onRELATIVELT@dayofweek@ago@2',
                                id: 'ds_claims_overdue',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_claims_overdue', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 7,
                    width: 16,
                    position: { x: 32, y: 3 },
                },
                {
                    $id: Now.ID['dash_desk_heading_reports'],
                    component: 'heading',
                    componentProps: { label: 'Reports', variant: 'header-secondary', level: '2' },
                    height: 3,
                    width: 48,
                    position: { x: 0, y: 10 },
                },
                {
                    $id: Now.ID['dash_desk_lost_by_state'],
                    component: 'pie',
                    name: 'Lost reports by state',
                    componentProps: {
                        headerTitle: 'Lost reports by state',
                        showHeader: true,
                        showBorder: true,
                        showLegend: true,
                        legendPosition: 'bottom',
                        dataSources: [
                            { sourceType: 'table', tableOrViewName: 'x_2334487_lost_and_lost_item', filterQuery: '', id: 'ds_lost' },
                        ],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_lost', groupByField: 'state', isChoice: true }],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_lost', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 16,
                    width: 16,
                    position: { x: 0, y: 13 },
                },
                {
                    $id: Now.ID['dash_desk_found_by_category'],
                    component: 'vertical-bar',
                    name: 'Found items by category',
                    componentProps: {
                        headerTitle: 'Found items by category',
                        showHeader: true,
                        showBorder: true,
                        dataSources: [
                            { sourceType: 'table', tableOrViewName: 'x_2334487_lost_and_found_item', filterQuery: '', id: 'ds_found_cat' },
                        ],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_found_cat', groupByField: 'category', isChoice: true }],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_found_cat', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 16,
                    width: 16,
                    position: { x: 16, y: 13 },
                },
                {
                    $id: Now.ID['dash_desk_found_by_location'],
                    component: 'horizontal-bar',
                    name: 'Found items by location',
                    componentProps: {
                        headerTitle: 'Found items by location',
                        showHeader: true,
                        showBorder: true,
                        dataSources: [
                            { sourceType: 'table', tableOrViewName: 'x_2334487_lost_and_found_item', filterQuery: '', id: 'ds_found_loc' },
                        ],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_found_loc', groupByField: 'found_location', isChoice: false }],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_found_loc', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 16,
                    width: 16,
                    position: { x: 32, y: 13 },
                },
                {
                    $id: Now.ID['dash_desk_decisions_by_method'],
                    component: 'vertical-bar',
                    name: 'Staff match decisions by scoring method',
                    componentProps: {
                        headerTitle: 'Staff match decisions by scoring method',
                        showHeader: true,
                        showBorder: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2334487_lost_and_match',
                                filterQuery: 'statusINaccepted,rejected',
                                id: 'ds_decisions',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_decisions', groupByField: 'scoring_method', isChoice: true }],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_decisions', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 16,
                    width: 16,
                    position: { x: 0, y: 29 },
                },
                {
                    $id: Now.ID['dash_desk_registrations_by_state'],
                    component: 'pie',
                    name: 'Registrations by state',
                    componentProps: {
                        headerTitle: 'Registrations by state',
                        showHeader: true,
                        showBorder: true,
                        showLegend: true,
                        legendPosition: 'bottom',
                        dataSources: [
                            { sourceType: 'table', tableOrViewName: 'x_2334487_lost_and_registration', filterQuery: '', id: 'ds_reg' },
                        ],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_reg', groupByField: 'state', isChoice: true }],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_reg', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 16,
                    width: 16,
                    position: { x: 16, y: 29 },
                },
                {
                    $id: Now.ID['dash_desk_disposal_review_list'],
                    // The SDK leaves 'list-simple' unresolved on install; this is the simple list macroponent's sys_id
                    component: '2b1c080881e05dc63b917044290b233f',
                    name: 'Items in disposal review',
                    componentProps: {
                        listTitle: 'Items in disposal review',
                        table: 'x_2334487_lost_and_found_item',
                        query: 'state=disposal_review^ORDERBYdisposal_flagged_on',
                        fixedQuery: '',
                        columns: 'number,item_title,category,disposal_method,disposal_flagged_on',
                        limit: 10,
                        maxColumns: 5,
                        showBorder: true,
                        wordWrap: false,
                    },
                    height: 16,
                    width: 16,
                    position: { x: 32, y: 29 },
                },
            ],
        },
    ],
    permissions: [
        { $id: Now.ID['dash_desk_perm_staff'], role: Now.ref('sys_user_role', { name: 'x_2334487_lost_and.staff' }), canRead: true },
        { $id: Now.ID['dash_desk_perm_lf_admin'], role: Now.ref('sys_user_role', { name: 'x_2334487_lost_and.lost_found_admin' }), canRead: true, canWrite: true },
        { $id: Now.ID['dash_desk_perm_admin'], role: Now.ref('sys_user_role', { name: 'x_2334487_lost_and.admin' }), canRead: true, canWrite: true, canShare: true },
    ],
    visibilities: [{ $id: Now.ID['dash_desk_in_workspace'], experience: workspaceDesk }],
})
