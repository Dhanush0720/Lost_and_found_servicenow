import '@servicenow/sdk/global'
import { EmailNotification } from '@servicenow/sdk/core'
import { groupDesk } from '../security/groups.now'

// Notifications added after the mentor review: confirmations, a rejected match, a pickup reminder
// and the ageing alert sent to the desk group instead of a fixed address.

EmailNotification({
    $id: Now.ID['notif_lost_report_received'],
    table: 'x_2334487_lost_and_lost_item',
    name: 'Lost Report Received',
    description: 'Confirm to the reporter that their lost report was recorded',
    active: true,
    triggerConditions: { onRecordInsert: true, condition: 'state=open' },
    recipientDetails: { recipientFields: ['reporter'] },
    emailContent: {
        subject: 'Lost & Found: we have your report ${number}',
        messageHtml: '<p>Your lost item report <b>${number}</b> (${item_title}) is recorded.</p><p>Every found item handed in is compared with it. You will get an email when the desk confirms a match. You can follow it under <b>My Requests</b> in the portal.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_found_item_stored'],
    table: 'x_2334487_lost_and_found_item',
    name: 'Found Item Stored — Thank You',
    description: 'Tell the person who logged a found item that the desk now has it in storage',
    active: true,
    triggerConditions: { onRecordInsert: true, onRecordUpdate: true, condition: 'state=stored^stateVALCHANGES' },
    recipientDetails: { recipientFields: ['logged_by'] },
    emailContent: {
        subject: 'Lost & Found: ${number} is now in safe keeping',
        messageHtml: '<p>Thank you for handing in <b>${item_title}</b> (${number}). It is now stored at ${storage_location}, and it is being compared with open lost reports.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_match_rejected_owner'],
    table: 'x_2334487_lost_and_match',
    name: 'Match Not Confirmed',
    description: 'Tell the lost item reporter that a suggested found item turned out not to be theirs',
    active: true,
    triggerConditions: { onRecordUpdate: true, condition: 'statusCHANGESTOrejected' },
    recipientDetails: { recipientFields: ['lost_item.reporter'] },
    emailContent: {
        subject: 'Lost & Found: update on your report ${lost_item.number}',
        messageHtml: '<p>The desk checked a possible match for your report <b>${lost_item.number}</b>, and it is not your item.</p><p>Your report stays open and new found items keep being compared with it.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_claim_pickup_reminder'],
    table: 'x_2334487_lost_and_claim',
    name: 'Pickup Reminder — Item Waiting',
    description: 'Remind the claimant daily when an approved claim has not been collected for 3 days',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2334487_lost_and.claim.pickup_reminder', condition: 'verification_state=approved' },
    recipientDetails: { recipientFields: ['claimant'] },
    emailContent: {
        subject: 'Lost & Found: your item from claim ${number} is still waiting',
        messageHtml: '<p>Your claim <b>${number}</b> was approved, but the item has not been collected yet.</p><p>Please visit <b>${found_item.storage_location}</b> with your college ID or another photo ID. The desk will check your ID and ask you to confirm the item before handing it over.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_ageing_alert_desk'],
    table: 'x_2334487_lost_and_found_item',
    name: 'Ageing Found Items — Desk Alert',
    description: 'Daily alert to the desk group when stored found items are older than 30 days',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2334487_lost_and.item.ageing_alert' },
    recipientDetails: { recipientGroups: [groupDesk] },
    emailContent: {
        subject: 'Lost & Found: ${event.parm1} found item(s) stored over 30 days',
        messageHtml: '<p>${event.parm1} found item(s) have been in storage for more than 30 days. The oldest is <b>${number}</b> (${item_title}).</p><p>Review them in the <b>Lost &amp; Found Desk</b> dashboard or the <b>Found Items</b> list.</p>',
    },
})
