import '@servicenow/sdk/global'
import { SPPage } from '@servicenow/sdk/core'

// Public sign-in page of the Lost & Found portal: the out-of-box Login widget, plus a link to the
// platform's self-registration form (User Registration Request plugin, com.snc.user_registration).
// An admin approves each request under User Administration > Pending User Registrations; the flow in
// flows/self-registration-flow.now.ts then adds the new account to the Lost & Found - Students group.

// Out-of-box widgets by sys_id (Now.ref('sp_widget', { id }) does not resolve on install)
const HTML_WIDGET = '8679ef89cb21120000f8d856634c9c4f' // HTML (has no widget id)
const LOGIN_WIDGET = '6506d341cb33020000f8d856634c9cdc' // widget-login

export const lostFoundLoginPage = SPPage({
    pageId: 'x_2334487_lost_and_portal_login',
    title: 'Sign in - Lost & Found',
    category: 'custom',
    public: true,
    draft: false,
    containers: [
        {
            $id: Now.ID['container_lost_found_login'],
            name: 'Login Container',
            width: 'container',
            order: 100,
            rows: [
                {
                    $id: Now.ID['row_lost_found_login'],
                    order: 100,
                    columns: [
                        {
                            $id: Now.ID['col_lost_found_login'],
                            size: 6,
                            sizeSm: 8,
                            sizeXs: 12,
                            order: 100,
                            cssClass: 'col-md-offset-3 col-sm-offset-2',
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_login'],
                                    widget: LOGIN_WIDGET,
                                    order: 100,
                                },
                                {
                                    $id: Now.ID['inst_lost_found_register_link'],
                                    widget: HTML_WIDGET,
                                    widgetParameters: {
                                        html: `<p class="text-center">New student? <a href="/user_registration_request.do">Request an account</a>.<br/>
<span class="text-muted">The Lost &amp; Found admin reviews each request. You get an email with your user name and a temporary password once it is approved.</span></p>`,
                                    },
                                    order: 200,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})
