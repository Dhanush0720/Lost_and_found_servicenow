import '@servicenow/sdk/global'
import { InboundEmailAction } from '@servicenow/sdk/core'
import { roleStudent } from '../security/roles.now'
import { createLostReportFromEmail } from '../../server/email/lost-report-email'

// Runs before the platform's own "Create Incident" action and stops there, so a lost report never becomes an incident.
// Staff, security and admin roles all contain the student role, so every app user can use it; unknown senders cannot.
InboundEmailAction({
    $id: Now.ID['iea_lost_report'],
    name: 'Lost & Found - Lost report by email',
    description: 'An email with the subject "Lost: <item>" from a registered user creates an open lost report for the sender',
    action: 'record_action',
    table: 'x_2334487_lost_and_lost_item',
    type: 'new',
    active: true,
    order: 50,
    stopProcessing: true,
    filterCondition: 'subjectSTARTSWITHLost:^EQ',
    requiredRoles: [roleStudent],
    script: createLostReportFromEmail,
})
