import { GlideRecord, gs } from '@servicenow/glide'
import { restoreSupersededForItems } from './scoring-engine.ts'

var VALID_STATUSES = ['suggested', 'accepted', 'rejected', 'superseded']

function abortMatch(current: GlideRecord, msg: string): void {
    gs.addErrorMessage(msg)
    current.setAbortAction(true)
}

function hasOtherAcceptedMatch(field: string, itemId: string, excludeMatchId: string): boolean {
    var gr = new GlideRecord('x_2334487_lost_and_match')
    gr.addQuery(field, itemId)
    gr.addQuery('status', 'accepted')
    if (excludeMatchId) gr.addQuery('sys_id', '!=', excludeMatchId)
    gr.setLimit(1)
    gr.query()
    return gr.next()
}

/**
 * Before insert/update on Match Suggestion (LF-04). Enforces:
 * - status must be one of suggested / accepted / rejected
 * - new suggestions start as suggested
 * - allowed transitions: suggested -> accepted | rejected | superseded, superseded -> suggested,
 *   accepted -> rejected (undo, only with no active claim)
 * - accepting requires the Lost Item to be Open, the Found Item to be Stored, and no other accepted match on either item
 */
export function guardMatchTransition(current: GlideRecord, previous: GlideRecord): void {
    var newStatus = String(current.getValue('status') || '')
    if (VALID_STATUSES.indexOf(newStatus) === -1) {
        abortMatch(current, 'Invalid match status: ' + newStatus)
        return
    }

    if (current.isNewRecord()) {
        if (newStatus !== 'suggested') {
            abortMatch(current, 'New match suggestions must start as Suggested.')
        }
        return
    }

    var oldStatus = previous ? String(previous.getValue('status') || '') : ''
    if (newStatus === oldStatus) return

    var lostId = String(current.getValue('lost_item') || '')
    var foundId = String(current.getValue('found_item') || '')
    var matchId = current.getUniqueValue()

    if (oldStatus === 'suggested' && newStatus === 'rejected') return
    // System closes/reopens suggestions when another match is accepted or undone, or a rescore falls below threshold (LF-11/12)
    if (oldStatus === 'suggested' && newStatus === 'superseded') return
    if (oldStatus === 'superseded' && newStatus === 'suggested') return

    if (oldStatus === 'suggested' && newStatus === 'accepted') {
        var lost = new GlideRecord('x_2334487_lost_and_lost_item')
        if (!lost.get(lostId) || String(lost.getValue('state') || '') !== 'open') {
            abortMatch(current, 'This match cannot be accepted: the lost report is no longer Open.')
            return
        }
        var found = new GlideRecord('x_2334487_lost_and_found_item')
        if (!found.get(foundId) || String(found.getValue('state') || '') !== 'stored') {
            abortMatch(current, 'This match cannot be accepted: the found item is not Stored at the desk (confirm drop-off first, or it is already matched/returned).')
            return
        }
        if (hasOtherAcceptedMatch('lost_item', lostId, matchId) || hasOtherAcceptedMatch('found_item', foundId, matchId)) {
            abortMatch(current, 'This match cannot be accepted: one of the items already has an accepted match.')
            return
        }
        return
    }

    if (oldStatus === 'accepted' && newStatus === 'rejected') {
        var claim = new GlideRecord('x_2334487_lost_and_claim')
        claim.addQuery('lost_item', lostId)
        claim.addQuery('found_item', foundId)
        claim.addQuery('verification_state', 'IN', 'submitted,approved,completed')
        claim.setLimit(1)
        claim.query()
        if (claim.next()) {
            abortMatch(current, 'This accepted match has an active or completed claim (' + (claim.getValue('number') || '') + '). Reject the claim first.')
        }
        return
    }

    abortMatch(current, 'Match status cannot change from ' + oldStatus + ' to ' + newStatus + '.')
}

/**
 * After update on Match Suggestion when status changes away from accepted (undo or claim rejection):
 * return items that are still Matched (and have no other accepted match) to Open / Stored so they re-enter matching.
 */
export function onMatchUnaccepted(current: GlideRecord, _previous: GlideRecord): void {
    var matchId = current.getUniqueValue()
    var lostId = String(current.getValue('lost_item') || '')
    var foundId = String(current.getValue('found_item') || '')

    var lost = new GlideRecord('x_2334487_lost_and_lost_item')
    if (lostId && lost.get(lostId) && String(lost.getValue('state') || '') === 'matched' &&
        !hasOtherAcceptedMatch('lost_item', lostId, matchId)) {
        lost.setValue('state', 'open')
        lost.setValue('matched_on', '')
        lost.update()
    }

    var found = new GlideRecord('x_2334487_lost_and_found_item')
    if (foundId && found.get(foundId) && String(found.getValue('state') || '') === 'matched' &&
        !hasOtherAcceptedMatch('found_item', foundId, matchId)) {
        found.setValue('state', 'stored')
        found.setValue('matched_on', '')
        found.update()
    }

    // Suggestions closed only because of this acceptance become reviewable again (LF-11)
    restoreSupersededForItems(lostId, foundId)
}
