import '@servicenow/sdk/global'
import { SPWidget } from '@servicenow/sdk/core'

export const lostFoundDeskWidget = SPWidget({
    $id: Now.ID['widget_lf_desk'],
    id: 'x_2334487_lost_and_desk',
    name: 'Lost & Found Desk Console',
    description: 'Desk KPIs, registration approvals, label lookup, overdue reviews and disposal review queue',
    category: 'custom',
    htmlTemplate: Now.include('./template.html'),
    clientScript: Now.include('./client_script.js'),
    serverScript: Now.include('./server_script.js'),
    customCss: Now.include('./styles.css'),
    hasPreview: false,
})
