import { GlideRecord, gs } from '@servicenow/glide'
import { sendWhatsAppMessage, resolveContactPhone } from '../integrations/twilio-service.ts'
import { MATCH_HIGH_EVENT } from './events.ts'

/**
 * Async, once per suggestion reaching High (by rule score or AI re-rank). The event drives the
 * reporter and desk emails (parm1 = confidence score); WhatsApp has no notification engine, so it is sent here.
 */
export function onMatchBecameHigh(current: GlideRecord, previous: GlideRecord): void {
    gs.eventQueue(MATCH_HIGH_EVENT, current, String(current.getValue('confidence_score') || ''), '')
    sendAsyncMatchWhatsAppAlert(current, previous)
}

/**
 * Asynchronously send WhatsApp alerts when a High-confidence Match Suggestion is created or promoted to high.
 */
export function sendAsyncMatchWhatsAppAlert(current: GlideRecord, previous: GlideRecord): void {
    try {
        var band = String(current.getValue('band') || '')
        var status = String(current.getValue('status') || '')
        if (band !== 'high' || status !== 'suggested') return
        if (!current.isNewRecord() && previous && String(previous.getValue('band') || '') === 'high') return

        var lostId = String(current.getValue('lost_item') || '')
        if (!lostId) return

        var lostItem = new GlideRecord('x_2334487_lost_and_lost_item')
        if (!lostItem.get(lostId)) return

        var reporterId = String(lostItem.getValue('reporter') || '')
        var phone = resolveContactPhone(reporterId, lostId)
        if (!phone) return

        var score = String(current.getValue('confidence_score') || '')
        sendWhatsAppMessage(
            phone,
            'Lost & Found Alert: A high-confidence match (' + score + '% match) was found for your reported item: "' +
                (lostItem.getValue('item_title') || '') + '" (' + (lostItem.getValue('number') || '') +
                '). Visit the Lost & Found desk or portal to verify!'
        )
    } catch (e: any) {
        gs.warn('Async WhatsApp match alert skipped: ' + e.message)
    }
}

/**
 * Asynchronously send WhatsApp alerts when Claim verification_state transitions.
 */
export function sendAsyncClaimWhatsAppNotification(current: GlideRecord, previous: GlideRecord): void {
    try {
        var newState = String(current.getValue('verification_state') || '')
        var oldState = previous ? String(previous.getValue('verification_state') || '') : ''
        if (!newState || newState === oldState) return

        var claimNum = String(current.getValue('number') || '')
        var claimantId = String(current.getValue('claimant') || '')
        var lostId = String(current.getValue('lost_item') || '')
        var phone = resolveContactPhone(claimantId, lostId)
        if (!phone) return

        if (newState === 'approved') {
            sendWhatsAppMessage(
                phone,
                'Lost & Found Update: Your Claim ' + claimNum + ' has been APPROVED. Please visit the Campus Lost & Found desk to collect your item.'
            )
        } else if (newState === 'completed') {
            sendWhatsAppMessage(
                phone,
                'Lost & Found Update: Handover complete for Claim ' + claimNum + '. Thank you for using Campus Lost & Found.'
            )
        } else if (newState === 'rejected') {
            sendWhatsAppMessage(
                phone,
                'Lost & Found Update: Your Claim ' + claimNum + ' could not be verified at the desk. Please visit Campus Security with additional ownership details if needed.'
            )
        }
    } catch (e: any) {
        gs.warn('Async WhatsApp claim notification skipped: ' + e.message)
    }
}
