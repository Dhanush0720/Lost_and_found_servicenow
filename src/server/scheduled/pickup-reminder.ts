import { GlideRecord, gs } from '@servicenow/glide'

/**
 * Daily pickup reminder. Fires x_2334487_lost_and.claim.pickup_reminder for every claim that
 * was approved more than 3 days ago and is still waiting for collection. The
 * "Pickup Reminder — Item Waiting" notification sends the email to the claimant.
 */
export function sendPickupReminders(): number {
    var claim = new GlideRecord('x_2334487_lost_and_claim')
    claim.addQuery('verification_state', 'approved')
    claim.addQuery('reviewed_on', '<', gs.daysAgoStart(3))
    claim.query()
    var sent = 0
    while (claim.next()) {
        gs.eventQueue('x_2334487_lost_and.claim.pickup_reminder', claim, '', '')
        sent++
    }
    gs.info('Lost & Found pickup reminder: ' + sent + ' claim(s) reminded.')
    return sent
}
