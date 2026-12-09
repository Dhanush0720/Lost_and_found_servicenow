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

/**
 * Post-insert script of "Claim a found item". The student goes back to the catalog instead of the
 * generic ticket page, with a plain message saying what happens next.
 */
export function confirmClaim(_producer: any, current: any): void {
    gs.addInfoMessage(
        'Claim ' + current.getValue('number') + ' has been sent to the Lost & Found desk. ' +
            'The desk will check your answer and email you when the item is ready to collect. ' +
            'Bring your photo ID when you come to collect it.'
    )
}

/** Post-insert script of "Report a lost item": plain confirmation instead of the generic ticket page. */
export function confirmLostReport(_producer: any, current: any): void {
    gs.addInfoMessage(
        'Lost report ' + current.getValue('number') + ' has been sent to the Lost & Found desk. ' +
            'We will email you if a matching item is handed in.'
    )
}

/** Post-insert script of "Hand in a found item": tells students to bring the item; desk entries are already stored. */
export function confirmFoundHandIn(_producer: any, current: any): void {
    var number = current.getValue('number')
    if (String(current.getValue('state')) === 'pending_dropoff') {
        gs.addInfoMessage(
            'Thank you. Found item ' + number + ' is logged. Please bring it to the Lost & Found desk so it can be stored.'
        )
    } else {
        gs.addInfoMessage('Found item ' + number + ' is logged and stored.')
    }
}

/**
 * Reference qualifier for "Your matched lost report" on Claim a found item: the current user's
 * matched lost reports that have no claim waiting (Submitted or Approved). Called through the
 * ClaimQualifier script include, because the portal reference picker ignores RLQUERY conditions.
 */
export function claimableReportsQuery(): string {
    var ids: string[] = []
    var lost = new GlideRecord('x_2334487_lost_and_lost_item')
    lost.addQuery('reporter', gs.getUserID())
    lost.addQuery('state', 'matched')
    lost.query()
    while (lost.next()) {
        var open = new GlideRecord('x_2334487_lost_and_claim')
        open.addQuery('lost_item', lost.getUniqueValue())
        open.addQuery('verification_state', 'IN', 'submitted,approved')
        open.setLimit(1)
        open.query()
        if (!open.next()) ids.push(lost.getUniqueValue())
    }
    return 'sys_idIN' + (ids.length ? ids.join(',') : 'none')
}
