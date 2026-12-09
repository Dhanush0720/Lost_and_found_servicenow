import { GlideRecord, gs } from '@servicenow/glide'
import { isDeskUser } from '../business-rules/claim-validation.ts'

/**
 * Pre-insert script of "Report a lost item". Variables map to fields with mapToField;
 * the reporter and state are set here so a catalog submission ends up exactly like a portal report.
 */
export function prepareLostReport(_producer: any, current: any): void {
    current.setValue('reporter', gs.getUserID())
    current.setValue('state', 'open')
}

/**
 * Pre-insert script of "Hand in a found item". Desk roles take the item into custody at once;
 * anyone else must still bring it to the desk, so it waits in Awaiting desk drop-off.
 */
export function prepareFoundHandIn(_producer: any, current: any): void {
    current.setValue('logged_by', gs.getUserID())
    current.setValue('state', isDeskUser() ? 'stored' : 'pending_dropoff')
    current.setValue('storage_location', 'Lost and Found Office')
}

/**
 * Pre-insert script of "Claim a found item". The student picks their own matched lost report;
 * the found item comes from the match the desk accepted. The Claim Validation rule still checks
 * ownership, the accepted match and that only one claim is active per item.
 */
export function prepareClaim(_producer: any, current: any): void {
    current.setValue('claimant', gs.getUserID())
    current.setValue('verification_state', 'submitted')
    var lostId = String(current.getValue('lost_item') || '')
    if (!lostId) return
    var m = new GlideRecord('x_2334487_lost_and_match')
    m.addQuery('lost_item', lostId)
    m.addQuery('status', 'accepted')
    m.setLimit(1)
    m.query()
    if (m.next()) current.setValue('found_item', m.getValue('found_item'))
}
