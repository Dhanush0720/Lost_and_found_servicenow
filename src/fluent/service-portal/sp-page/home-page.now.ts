import '@servicenow/sdk/global'
import { SPPage } from '@servicenow/sdk/core'

// Student home of the Lost & Found portal, built only from out-of-box Service Portal widgets
// (no custom widget, CSS or client script). The portal theme styles everything.
//   cat-homepage-search : searches this portal's catalog and knowledge base (Lost & Found only)
//   HTML (no widget id) : the three actions, as links to the catalog forms
//   widget-simple-list  : the signed-in user's own lost reports and claims (row ACLs still apply)
//   sn-va-sp-widget     : Virtual Agent chat; its Conversational Catalog topic runs the same forms in chat

// Out-of-box widgets by sys_id: Now.ref('sp_widget', { id }) does not resolve on install and leaves the
// instance with no widget (that is why this page was blank before)
const HTML_WIDGET = '8679ef89cb21120000f8d856634c9c4f' // HTML (has no widget id)
const CATALOG_SEARCH_WIDGET = 'e709a97287580300e0ef0cf888cb0bdd' // cat-homepage-search
const SIMPLE_LIST_WIDGET = '5b255672cb03020000f8d856634c9c28' // widget-simple-list
const VIRTUAL_AGENT_WIDGET = '20c6031e733013004ab2369f2ef6a7c7' // sn-va-sp-widget: floating chat button

// Links use the sys_ids of the record producers in catalog/lost-found-catalog.now.ts (Report a lost item
// 7c84..., Hand in a found item d70c..., Claim a found item 3826...) and of the Lost & Found Help KB
const HELP_KB = 'c7fdbb9746954ab58eeb9b14270d7d80'


export const lostFoundHomePage = SPPage({
    pageId: 'x_2334487_lost_and_portal_home',
    title: 'Lost and Found',
    category: 'custom',
    public: false,
    draft: false,
    containers: [
        {
            $id: Now.ID['container_lost_found_main'],
            name: 'Portal Main Container',
            width: 'container',
            order: 100,
            rows: [
                {
                    $id: Now.ID['row_lost_found_search'],
                    order: 100,
                    columns: [
                        {
                            $id: Now.ID['col_lost_found_search'],
                            size: 12,
                            sizeSm: 12,
                            sizeXs: 12,
                            order: 100,
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_search'],
                                    widget: CATALOG_SEARCH_WIDGET,
                                    widgetParameters: {
                                        typeahead_search: "{title: 'Lost something? Found something?', size: 'lg', color: 'default'}",
                                    },
                                    order: 100,
                                },
                            ],
                        },
                    ],
                },
                {
                    $id: Now.ID['row_lost_found_actions'],
                    order: 200,
                    columns: [
                        {
                            $id: Now.ID['col_lost_found_report'],
                            size: 4,
                            sizeSm: 4,
                            sizeXs: 12,
                            order: 100,
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_report'],
                                    widget: HTML_WIDGET,
                                    widgetParameters: {
                                        html: `<div class="panel panel-default"><div class="panel-body text-center"><a href="?id=sc_cat_item&amp;sys_id=7c8417477da040b99cf66170914c9826"><span class="fa fa-search fa-3x" aria-hidden="true"></span><h3>Report a lost item</h3></a><p class="text-muted">Tell the desk what you lost. You are told when a likely match is handed in.</p></div></div>`,
                                    },
                                    order: 100,
                                },
                            ],
                        },
                        {
                            $id: Now.ID['col_lost_found_hand_in'],
                            size: 4,
                            sizeSm: 4,
                            sizeXs: 12,
                            order: 200,
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_hand_in'],
                                    widget: HTML_WIDGET,
                                    widgetParameters: {
                                        html: `<div class="panel panel-default"><div class="panel-body text-center"><a href="?id=sc_cat_item&amp;sys_id=d70c8d5f44864dfeb3f47545e762a33d"><span class="fa fa-hand-paper-o fa-3x" aria-hidden="true"></span><h3>Hand in a found item</h3></a><p class="text-muted">Log something you found, then bring it to the Lost & Found desk.</p></div></div>`,
                                    },
                                    order: 100,
                                },
                            ],
                        },
                        {
                            $id: Now.ID['col_lost_found_claim'],
                            size: 4,
                            sizeSm: 4,
                            sizeXs: 12,
                            order: 300,
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_claim'],
                                    widget: HTML_WIDGET,
                                    widgetParameters: {
                                        html: `<div class="panel panel-default"><div class="panel-body text-center"><a href="?id=sc_cat_item&amp;sys_id=3826ca175a7849b28aa4c10fcf90eabb"><span class="fa fa-check-circle-o fa-3x" aria-hidden="true"></span><h3>Claim a found item</h3></a><p class="text-muted">Matched with an item? Claim it and the desk verifies it is yours.</p></div></div>`,
                                    },
                                    order: 100,
                                },
                            ],
                        },
                    ],
                },
                {
                    $id: Now.ID['row_lost_found_mine'],
                    order: 300,
                    columns: [
                        {
                            $id: Now.ID['col_lost_found_my_reports'],
                            size: 6,
                            sizeSm: 6,
                            sizeXs: 12,
                            order: 100,
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_my_reports'],
                                    widget: SIMPLE_LIST_WIDGET,
                                    title: 'My lost reports',
                                    glyph: 'search',
                                    widgetParameters: {
                                        table: 'x_2334487_lost_and_lost_item',
                                        filter: 'reporter=javascript:gs.getUserID()^ORDERBYDESCsys_created_on',
                                        display_field: 'item_title',
                                        secondary_fields: 'number,state',
                                        maximum_entries: 10,
                                        always_show: true,
                                        hide_footer: true,
                                    },
                                    order: 100,
                                },
                            ],
                        },
                        {
                            $id: Now.ID['col_lost_found_my_claims'],
                            size: 6,
                            sizeSm: 6,
                            sizeXs: 12,
                            order: 200,
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_my_claims'],
                                    widget: SIMPLE_LIST_WIDGET,
                                    title: 'My claims',
                                    glyph: 'check-circle-o',
                                    widgetParameters: {
                                        table: 'x_2334487_lost_and_claim',
                                        filter: 'claimant=javascript:gs.getUserID()^ORDERBYDESCsys_created_on',
                                        display_field: 'number',
                                        secondary_fields: 'verification_state',
                                        maximum_entries: 10,
                                        always_show: true,
                                        hide_footer: true,
                                    },
                                    order: 100,
                                },
                            ],
                        },
                    ],
                },
                {
                    $id: Now.ID['row_lost_found_help'],
                    order: 400,
                    columns: [
                        {
                            $id: Now.ID['col_lost_found_help'],
                            size: 12,
                            sizeSm: 12,
                            sizeXs: 12,
                            order: 100,
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_virtual_agent'],
                                    widget: VIRTUAL_AGENT_WIDGET,
                                    order: 200,
                                },
                                {
                                    $id: Now.ID['inst_lost_found_help'],
                                    widget: HTML_WIDGET,
                                    widgetParameters: {
                                        html: `<p class="text-center"><span class="fa fa-question-circle" aria-hidden="true"></span> <a href="?id=kb_view&amp;kb_knowledge_base=${HELP_KB}">How Lost &amp; Found works</a> &middot; <span class="fa fa-comments" aria-hidden="true"></span> Or use the chat button to report by chat</p>`,
                                    },
                                    order: 100,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})
