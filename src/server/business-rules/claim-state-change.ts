import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'
import { sendWhatsAppMessage, resolveContactPhone } from '../integrations/twilio-service.ts'

/**
 * Handle Claim state transitions:
 * - Approved: Set Found Item to "Handover pending", add Custody Log entry (Released), create handover task, send WhatsApp
 * - Completed: Set both items to "Returned", add Custody Log entry (Returned)
 * - Rejected: Set Found Item back to "Stored"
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

        // Create a handover task (guarded so cross-scope task permissions never break claim update)
        try {
            var task = new GlideRecord('task')
            task.initialize()
            task.setValue('short_description', 'Handover: ' + current.getValue('number'))
            task.setValue('description', 'Hand over the found item to the claimant. Claim: ' + current.getValue('number'))
            if (current.getValue('approver')) {
                task.setValue('assigned_to', current.getValue('approver'))
            }
            task.insert()
        } catch (taskErr: any) {
            gs.warn('Optional handover task creation skipped: ' + taskErr.message)
        }

        // Send WhatsApp notification to claimant
        try {
            var claimantId = current.getValue('claimant')
            var phone = resolveContactPhone(claimantId, lostId)
            if (phone) {
                var claimNum = current.getValue('number')
                sendWhatsAppMessage(
                    phone,
                    'Lost & Found Update: Your Claim ' + claimNum + ' has been APPROVED. Please visit the Campus Lost & Found desk to collect your item.'
                )
            }
        } catch (waErr: any) {
            gs.warn('Optional WhatsApp notification skipped: ' + waErr.message)
        }
    }

    if (newState === 'completed') {
        // Set both items to Returned
        if (lostId) {
            var lostItem = new GlideRecord('x_2334487_lost_and_lost_item')
            if (lostItem.get(lostId)) {
                lostItem.setValue('state', 'returned')
                lostItem.update()
            }
        }

        if (foundId) {
            var foundItemRet = new GlideRecord('x_2334487_lost_and_found_item')
            if (foundItemRet.get(foundId)) {
                foundItemRet.setValue('state', 'returned')
                foundItemRet.update()
            }

            // Add Custody Log entry (Returned)
            var logReturned = new GlideRecord('x_2334487_lost_and_custody_log')
            logReturned.initialize()
            logReturned.setValue('found_item', foundId)
            logReturned.setValue('event', 'returned')
            logReturned.setValue('handled_by', gs.getUserID())
            logReturned.setValue('timestamp', now)
            logReturned.setValue('notes', 'Returned to owner - Claim ' + current.getValue('number'))
            logReturned.insert()
        }

        try {
            var compPhone = resolveContactPhone(current.getValue('claimant'), lostId)
            if (compPhone) {
                sendWhatsAppMessage(
                    compPhone,
                    'Lost & Found Update: Handover complete for Claim ' + current.getValue('number') + '. Thank you for using Ramachandra Campus Lost & Found!'
                )
            }
        } catch (waCompErr: any) {
            gs.warn('Optional WhatsApp notification skipped: ' + waCompErr.message)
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

        try {
            var rejPhone = resolveContactPhone(current.getValue('claimant'), lostId)
            if (rejPhone) {
                sendWhatsAppMessage(
                    rejPhone,
                    'Lost & Found Update: Your Claim ' + current.getValue('number') + ' could not be verified at the desk. Please visit Campus Security with additional ownership details if needed.'
                )
            }
        } catch (waRejErr: any) {
            gs.warn('Optional WhatsApp notification skipped: ' + waRejErr.message)
        }
    }
}
