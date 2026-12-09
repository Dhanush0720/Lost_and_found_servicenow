import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'
import { restoreSupersededForItems } from './scoring-engine.ts'
import { CLAIM_APPROVED_EVENT } from './events.ts'

/**
 * Handle Claim state transitions:
 * - Approved: Set Found Item to "Handover pending", add Custody Log entry (Released), create handover task
 * - Completed: Set both items to "Returned", add Custody Log entry (Returned)
 * - Rejected: Reject accepted match & reset Found Item back to "Stored"
 * (Outbound WhatsApp messages run asynchronously in AsyncWhatsAppClaimNotification.)
 */
export function onClaimStateChange(current: any, previous: any): void {
    var newState = current.getValue('verification_state')
    var oldState = previous ? previous.getValue('verification_state') : ''

    var foundId = current.getValue('found_item')
    var lostId = current.getValue('lost_item')
    var now = new GlideDateTime()

    if (current.isNewRecord()) {
        var overrideFlag = current.getValue('desk_override')
        if ((overrideFlag === '1' || overrideFlag === 'true') && foundId) {
            var overrideReason = current.getValue('override_reason') || 'Desk walk-in override'
            var logOverride = new GlideRecord('x_2334487_lost_and_custody_log')
            logOverride.initialize()
            logOverride.setValue('found_item', foundId)
            logOverride.setValue('event', 'stored')
            logOverride.setValue('handled_by', gs.getUserID())
            logOverride.setValue('timestamp', now)
            logOverride.setValue('notes', ('Desk walk-in claim override (' + current.getValue('number') + '): ' + overrideReason).substring(0, 254))
            logOverride.insert()
        }
        return
    }

    if (newState === oldState) return

    if (newState === 'approved') {
        // Set Found Item to Handover pending
        if (foundId) {
            var foundItem = new GlideRecord('x_2334487_lost_and_found_item')
            if (foundItem.get(foundId)) {
                foundItem.setValue('state', 'handover_pending')
                foundItem.update()
            }

            // Add Custody Log entry (Released)
            var logReleased = new GlideRecord('x_2334487_lost_and_custody_log')
            logReleased.initialize()
            logReleased.setValue('found_item', foundId)
            logReleased.setValue('event', 'released')
            logReleased.setValue('handled_by', gs.getUserID())
            logReleased.setValue('timestamp', now)
            logReleased.setValue('notes', 'Released for handover - Claim ' + current.getValue('number'))
            logReleased.insert()
        }
        // The owner email listens for this event; the handover task is created by the Claim Approved flow
        gs.eventQueue(CLAIM_APPROVED_EVENT, current, String(current.getValue('claimant') || ''), String(current.getValue('approver') || ''))
    }

    if (newState === 'completed') {
        var claimNumber = String(current.getValue('number') || '')

        // Set both items to Returned with returned_on timestamp
        if (lostId) {
            var lostItem = new GlideRecord('x_2334487_lost_and_lost_item')
            if (lostItem.get(lostId)) {
                lostItem.setValue('state', 'returned')
                lostItem.setValue('returned_on', now)
                lostItem.update()
            }
        }

        if (foundId) {
            var foundItemRet = new GlideRecord('x_2334487_lost_and_found_item')
            if (foundItemRet.get(foundId)) {
                foundItemRet.setValue('state', 'returned')
                foundItemRet.setValue('returned_on', now)
                foundItemRet.update()
            }

            // Add Custody Log entry (Returned)
            var logReturned = new GlideRecord('x_2334487_lost_and_custody_log')
            logReturned.initialize()
            logReturned.setValue('found_item', foundId)
            logReturned.setValue('event', 'returned')
            logReturned.setValue('handled_by', gs.getUserID())
            logReturned.setValue('timestamp', now)
            logReturned.setValue('notes', ('Returned to owner - Claim ' + claimNumber + '. Photo ID checked (' + (current.getDisplayValue('id_type') || 'not recorded') + '), owner confirmed the item in person.').substring(0, 254))
            logReturned.insert()
        }

        // Close open handover task(s) created for this claim
        try {
            if (claimNumber) {
                var grTask = new GlideRecord('task')
                grTask.addQuery('short_description', 'Handover: ' + claimNumber)
                grTask.addActiveQuery()
                grTask.query()
                while (grTask.next()) {
                    grTask.setValue('state', 3) // Closed Complete
                    grTask.setValue('active', false)
                    grTask.setValue('work_notes', 'Handover completed and item returned for Claim ' + claimNumber)
                    grTask.update()
                }
            }
        } catch (closeTaskErr: any) {
            gs.warn('Optional handover task close skipped: ' + closeTaskErr.message)
        }
    }

    if (newState === 'rejected') {
        // Mark corresponding accepted match as rejected so the items can re-enter matching cleanly
        if (lostId && foundId) {
            var grMatchedPair = new GlideRecord('x_2334487_lost_and_match')
            grMatchedPair.addQuery('lost_item', lostId)
            grMatchedPair.addQuery('found_item', foundId)
            grMatchedPair.addQuery('status', 'accepted')
            grMatchedPair.query()
            while (grMatchedPair.next()) {
                grMatchedPair.setValue('status', 'rejected')
                grMatchedPair.update()
            }

            var grLostReset = new GlideRecord('x_2334487_lost_and_lost_item')
            if (grLostReset.get(lostId) && grLostReset.getValue('state') === 'matched') {
                var grOtherAccepted = new GlideRecord('x_2334487_lost_and_match')
                grOtherAccepted.addQuery('lost_item', lostId)
                grOtherAccepted.addQuery('status', 'accepted')
                grOtherAccepted.setLimit(1)
                grOtherAccepted.query()
                if (!grOtherAccepted.next()) {
                    grLostReset.setValue('state', 'open')
                    grLostReset.update()
                }
            }
        }

        // Set Found Item back to Stored
        if (foundId) {
            var foundItemBack = new GlideRecord('x_2334487_lost_and_found_item')
            if (foundItemBack.get(foundId)) {
                foundItemBack.setValue('state', 'stored')
                foundItemBack.update()
            }
        }
        // Other candidates closed by the acceptance become reviewable again (LF-11)
        if (lostId && foundId) restoreSupersededForItems(lostId, foundId)
    }
}
