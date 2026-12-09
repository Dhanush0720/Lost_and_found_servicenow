import '@servicenow/sdk/global'
import { EmailNotification, Record } from '@servicenow/sdk/core'
import { groupDesk } from '../security/groups.now'

// Event fired by the registration business rule; parm1 = applicant email (the account may still be inactive)
Record({
    $id: Now.ID['event_registration_decided'],
    table: 'sysevent_register',
    data: {
        event_name: 'x_2334487_lost_and.registration.decided',
        table: 'x_2334487_lost_and_registration',
        description: 'A Lost & Found registration request was approved or rejected (parm1 = applicant email)',
    },
})

EmailNotification({
    $id: Now.ID['notif_registration_received_desk'],
    table: 'x_2334487_lost_and_registration',
    name: 'Registration Received — Desk Review Needed',
    description: 'Tell the desk group a new self-registration is waiting for ID verification',
    active: true,
    triggerConditions: { onRecordInsert: true, condition: 'state=pending' },
    recipientDetails: { recipientGroups: [groupDesk] },
    emailContent: {
        subject: 'Lost & Found: registration ${number} needs review (${user_type})',
        messageHtml: '<p>${first_name} ${last_name} (${college_id}, ${department}) registered as <b>${user_type}</b>.</p><p>Check the college ID, then approve or reject it in the Lost &amp; Found <b>Desk console</b>.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_registration_approved'],
    table: 'x_2334487_lost_and_registration',
    name: 'Registration Approved — Account Active',
    description: 'Tell the applicant their account is active (sent to the email in the request)',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2334487_lost_and.registration.decided', condition: 'state=approved' },
    recipientDetails: { eventParm1WithRecipient: true },
    emailContent: {
        subject: 'Lost & Found: your account is active',
        messageHtml: '<p>Hi ${first_name},</p><p>The Lost &amp; Found desk verified your details. Sign in to the Lost &amp; Found portal with <b>${email}</b> and the password you chose.</p><p>${linked_reports} earlier WhatsApp report(s) from your number are now linked to your account.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_registration_rejected'],
    table: 'x_2334487_lost_and_registration',
    name: 'Registration Not Approved',
    description: 'Tell the applicant why the registration was not approved',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2334487_lost_and.registration.decided', condition: 'state=rejected' },
    recipientDetails: { eventParm1WithRecipient: true },
    emailContent: {
        subject: 'Lost & Found: registration ${number} was not approved',
        messageHtml: '<p>Hi ${first_name},</p><p>The desk could not approve your registration: ${rejection_reason}.</p><p>You can register again with corrected details, or visit the Lost &amp; Found desk with your college ID.</p>',
    },
})

// LF-18: desk alerts that were missing
EmailNotification({
    $id: Now.ID['notif_claim_submitted_desk'],
    table: 'x_2334487_lost_and_claim',
    name: 'Claim Submitted — Desk Verification Needed',
    description: 'Tell the desk group a new ownership claim is waiting',
    active: true,
    triggerConditions: { onRecordInsert: true, condition: 'verification_state=submitted' },
    recipientDetails: { recipientGroups: [groupDesk] },
    emailContent: {
        subject: 'Lost & Found: claim ${number} needs verification',
        messageHtml: '<p>Claim <b>${number}</b> for found item ${found_item.number} was submitted by ${claimant}.</p><p>Compare the proof of ownership with the item before approving.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_high_match_desk'],
    table: 'x_2334487_lost_and_match',
    name: 'High-Confidence Match — Desk Review',
    description: 'Tell the desk group when a suggestion first becomes high confidence',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2334487_lost_and.match.high', condition: 'status=suggested' },
    recipientDetails: { recipientGroups: [groupDesk] },
    emailContent: {
        subject: 'Lost & Found: high-confidence match ${lost_item.number} ↔ ${found_item.number} (${confidence_score})',
        messageHtml: '<p>A high-confidence match is waiting for review (score ${confidence_score}, method ${scoring_method}).</p><p>${ai_reason}</p><p>Open ${URI_REF} and use <b>Accept match</b> or <b>Reject match</b>.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_claim_rejected_owner'],
    table: 'x_2334487_lost_and_claim',
    name: 'Claim Not Approved',
    description: 'Tell the claimant their claim was rejected',
    active: true,
    triggerConditions: { onRecordUpdate: true, condition: 'verification_stateCHANGESTOrejected' },
    recipientDetails: { recipientFields: ['claimant'] },
    emailContent: {
        subject: 'Lost & Found: claim ${number} was not approved',
        messageHtml: '<p>The desk could not verify claim <b>${number}</b>. If the item is yours, visit the Lost &amp; Found desk with proof of ownership. Your lost report stays open and matching continues.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_claim_completed_owner'],
    table: 'x_2334487_lost_and_claim',
    name: 'Item Returned — Claim Completed',
    description: 'Confirm the handover to the claimant',
    active: true,
    triggerConditions: { onRecordUpdate: true, condition: 'verification_stateCHANGESTOcompleted' },
    recipientDetails: { recipientFields: ['claimant'] },
    emailContent: {
        subject: 'Lost & Found: ${found_item.number} returned to you',
        messageHtml: '<p>The desk recorded that item ${found_item.number} was handed over to you under claim <b>${number}</b>. If you did not receive it, contact the Lost &amp; Found desk immediately.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_disposal_review_desk'],
    table: 'x_2334487_lost_and_found_item',
    name: 'Found Item in Disposal Review',
    description: 'Tell the desk group an unclaimed item passed the retention period and needs a disposal decision',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_2334487_lost_and.item.disposal_review' },
    recipientDetails: { recipientGroups: [groupDesk] },
    emailContent: {
        subject: 'Lost & Found: ${number} is waiting for a disposal decision',
        messageHtml: '<p>${item_title} (${number}) was found on ${found_date} and nobody has claimed it.</p><p>Suggested method: <b>${disposal_method}</b>. Decide in the <b>Disposal Review</b> list of the Lost and Found menu.</p>',
    },
})
