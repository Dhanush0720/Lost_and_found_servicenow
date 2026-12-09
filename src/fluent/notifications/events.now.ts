import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

export const eventMatchHigh = Record({
    $id: Now.ID['event_match_high'],
    table: 'sysevent_register',
    data: {
        suffix: 'match.high',
        event_name: 'x_2334487_lost_and.match.high',
        table: 'x_2334487_lost_and_match',
        description: 'A match suggestion reached the High band (parm1 = confidence score)',
        fired_by: 'Business Rule: High Match Alert (event)',
    },
})

export const eventClaimApproved = Record({
    $id: Now.ID['event_claim_approved'],
    table: 'sysevent_register',
    data: {
        suffix: 'claim.approved',
        event_name: 'x_2334487_lost_and.claim.approved',
        table: 'x_2334487_lost_and_claim',
        description: 'A claim was approved by the desk (parm1 = claimant, parm2 = approver)',
        fired_by: 'Business Rule: Claim Verification State Change',
    },
})

export const eventDisposalReview = Record({
    $id: Now.ID['event_item_disposal_review'],
    table: 'sysevent_register',
    data: {
        suffix: 'item.disposal_review',
        event_name: 'x_2334487_lost_and.item.disposal_review',
        table: 'x_2334487_lost_and_found_item',
        description: 'An unclaimed found item moved to Disposal review (parm1 = suggested method)',
        fired_by: 'Business Rule: Found Item Retention Custody Trail',
    },
})

export const eventPickupReminder = Record({
    $id: Now.ID['event_claim_pickup_reminder'],
    table: 'sysevent_register',
    data: {
        suffix: 'claim.pickup_reminder',
        event_name: 'x_2334487_lost_and.claim.pickup_reminder',
        table: 'x_2334487_lost_and_claim',
        description: 'An approved claim has not been collected after 3 days',
        fired_by: 'Flow: Daily Pickup Reminder',
    },
})

export const eventAgeingAlert = Record({
    $id: Now.ID['event_item_ageing_alert'],
    table: 'sysevent_register',
    data: {
        suffix: 'item.ageing_alert',
        event_name: 'x_2334487_lost_and.item.ageing_alert',
        table: 'x_2334487_lost_and_found_item',
        description: 'Found items have been stored over 30 days (record = oldest item, parm1 = count)',
        fired_by: 'Flow: Daily Ageing Found Items Desk Alert',
    },
})
