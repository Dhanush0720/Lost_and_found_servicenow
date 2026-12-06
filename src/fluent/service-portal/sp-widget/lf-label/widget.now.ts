import '@servicenow/sdk/global'
import { SPWidget } from '@servicenow/sdk/core'

export const lostFoundLabelWidget = SPWidget({
    $id: Now.ID['widget_lf_label'],
    id: 'x_2334487_lost_and_label',
    name: 'Lost & Found Item Label',
    description: 'Printable shelf label with a Code 39 barcode of the found item number',
    category: 'custom',
    htmlTemplate: Now.include('./template.html'),
    clientScript: Now.include('./client_script.js'),
    serverScript: Now.include('./server_script.js'),
    customCss: Now.include('./styles.css'),
    hasPreview: false,
})
