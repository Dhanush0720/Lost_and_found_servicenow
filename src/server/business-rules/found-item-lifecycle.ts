import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'
import { retractSuggestionsForItem } from './scoring-engine.ts'
import { DISPOSAL_REVIEW_EVENT } from './events.ts'

var P = 'x_2334487_lost_and.retention.'

function hasActiveClaimOrAcceptedMatch(foundId: string): boolean {
    var c = new GlideRecord('x_2334487_lost_and_claim')
    c.addQuery('found_item', foundId)
    c.addQuery('verification_state', 'IN', 'submitted,approved')
    c.setLimit(1)
    c.query()
    if (c.next()) return true
    var m = new GlideRecord('x_2334487_lost_and_match')
    m.addQuery('found_item', foundId)
    m.addQuery('status', 'accepted')
    m.setLimit(1)
    m.query()
    return m.next()
}

/** Suggested disposal route by category: personal documents and valuables never go to donation. */
export function suggestDisposalMethod(category: string): string {
    if (category === 'id_card') return 'institution'
    if (category === 'phone' || category === 'laptop' || category === 'wallet') return 'police'
    if (category === 'book' || category === 'bag' || category === 'accessory') return 'donate'
    return 'recycle'
}

/**
 * Before update on Found Item, retention lifecycle (LF-29):
 * - Stored -> Disposal review: only without an active claim or accepted match; stamps the flag date and suggests a method
 * - Disposal review -> Disposed: needs a disposal method; Disposal review -> Stored extends retention
 * - Disposed is final
 */
export function guardFoundLifecycle(current: GlideRecord, previous: GlideRecord): void {
    var oldState = previous ? String(previous.getValue('state') || '') : ''
    var newState = String(current.getValue('state') || '')
    if (oldState === newState) return

    if (oldState === 'disposed') {
        gs.addErrorMessage('A disposed item cannot change state.')
        current.setAbortAction(true)
        return
    }
    if (newState === 'disposal_review') {
        if (oldState !== 'stored' || hasActiveClaimOrAcceptedMatch(current.getUniqueValue())) {
            gs.addErrorMessage('Only stored items without an active claim or accepted match can go to disposal review.')
            current.setAbortAction(true)
            return
        }
        current.setValue('disposal_flagged_on', new GlideDateTime())
        if (!current.getValue('disposal_method')) current.setValue('disposal_method', suggestDisposalMethod(String(current.getValue('category') || '')))
        return
    }
    if (newState === 'disposed') {
        if (oldState !== 'disposal_review') {
            gs.addErrorMessage('Items must pass disposal review (approval) before they are disposed.')
            current.setAbortAction(true)
            return
        }
        if (!current.getValue('disposal_method')) current.setValue('disposal_method', suggestDisposalMethod(String(current.getValue('category') || '')))
        current.setValue('disposed_on', new GlideDateTime())
        return
    }
    if (oldState === 'disposal_review' && newState === 'stored') {
        var days = parseInt(gs.getProperty(P + 'extension_days', '30'), 10) || 30
        var until = new GlideDateTime()
        until.addDaysUTC(days)
        current.setValue('retention_extended_until', until)
    }
}

function custody(foundId: string, event: string, notes: string): void {
    var log = new GlideRecord('x_2334487_lost_and_custody_log')
    log.initialize()
    log.setValue('found_item', foundId)
    log.setValue('event', event)
    log.setValue('handled_by', gs.getUserID())
    log.setValue('timestamp', new GlideDateTime())
    log.setValue('notes', notes.substring(0, 254))
    log.insert()
}

/** After update on Found Item when state changes: custody trail for retention events; disposed items leave matching. */
export function onFoundLifecycleChange(current: GlideRecord, previous: GlideRecord): void {
    var oldState = previous ? String(previous.getValue('state') || '') : ''
    var newState = String(current.getValue('state') || '')
    var id = current.getUniqueValue()
    if (newState === 'disposal_review') {
        custody(id, 'disposal_review', 'Unclaimed past retention period; awaiting desk approval. Suggested method: ' + current.getDisplayValue('disposal_method'))
        gs.eventQueue(DISPOSAL_REVIEW_EVENT, current, String(current.getValue('disposal_method') || ''), '')
    } else if (newState === 'disposed') {
        custody(id, 'disposed', 'Disposed after approval. Method: ' + current.getDisplayValue('disposal_method'))
        retractSuggestionsForItem('found_item', id)
    } else if (oldState === 'disposal_review' && newState === 'stored') {
        custody(id, 'retention_extended', 'Disposal not approved; retention extended until ' + current.getDisplayValue('retention_extended_until'))
    }
}
