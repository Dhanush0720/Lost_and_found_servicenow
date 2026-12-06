import '@servicenow/sdk/global'
import { SPWidget } from '@servicenow/sdk/core'

export const lostFoundRegisterWidget = SPWidget({
    $id: Now.ID['widget_lf_register'],
    id: 'x_2334487_lost_and_register',
    name: 'Lost & Found Self-Registration',
    description: 'Public sign-up form: creates an inactive account and a registration request for desk approval',
    category: 'custom',
    htmlTemplate: Now.include('./template.html'),
    clientScript: Now.include('./client_script.js'),
    serverScript: Now.include('./server_script.js'),
    customCss: Now.include('./styles.css'),
    hasPreview: false,
    public: true, // must render for visitors who are not signed in
})
