import '@servicenow/sdk/global'
import { EmailNotification } from '@servicenow/sdk/core'

EmailNotification({
    $id: Now.ID['notif_high_match'],
    table: 'x_2334487_lost_and_match',
    name: 'Match Suggested — Under Desk Review',
    description: 'Notify the lost item reporter when a potential high-confidence match is under desk review',
    active: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2334487_lost_and.match.high',
        condition: 'status=suggested',
    },
    recipientDetails: {
        recipientFields: ['lost_item.reporter'],
    },
    emailContent: {
        subject: 'Lost and Found: Potential match under desk review (${lost_item.number})',
        messageHtml: '<p>Good news! Our matching engine spotted a potential match (<b>${confidence_score}%</b> confidence) for your lost item report <b>${lost_item.number}</b>.</p><p>The Lost &amp; Found desk is currently verifying the item details. You will receive another notification with photos and claim instructions once a staff member accepts the match.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_match_accepted'],
    table: 'x_2334487_lost_and_match',
    name: 'Match Accepted — Ready to Claim',
    description: 'Notify the lost item reporter when desk staff accept a match suggestion so they can view the photo and claim',
    active: true,
    triggerConditions: {
        onRecordUpdate: true,
        condition: 'statusVALCHANGES^status=accepted',
    },
    recipientDetails: {
        recipientFields: ['lost_item.reporter'],
    },
    emailContent: {
        subject: 'Lost and Found: Your match is confirmed! Claim ${lost_item.number}',
        messageHtml: '<p>Desk staff have confirmed a match for your lost item report <b>${lost_item.number}</b>.</p><p>Sign in to the <b>Lost &amp; Found</b> portal and open <b>Claim a found item</b> to submit your ownership claim. Describe details only the owner would know; the item photo, full description and storage desk are shared once the desk approves your claim.</p>',
    },
})

EmailNotification({
    $id: Now.ID['notif_claim_approved'],
    table: 'x_2334487_lost_and_claim',
    name: 'Claim Approved — Ready for Pickup',
    description: 'Notify the claimant and the lost item reporter when the desk approves a claim',
    active: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2334487_lost_and.claim.approved',
    },
    recipientDetails: {
        recipientFields: ['claimant', 'lost_item.reporter'],
    },
    emailContent: {
        subject: 'Lost and Found: Claim ${number} approved — ready for pickup',
        messageHtml: '<p>Your ownership claim <b>${number}</b> has been approved.</p><p>Please visit <b>${found_item.storage_location}</b> with your college ID or another photo ID. The desk will check your ID and ask you to confirm the item in person before handing it over.</p>',
    },
})
