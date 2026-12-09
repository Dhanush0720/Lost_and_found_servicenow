import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'

function abortClaim(current: GlideRecord, msg: string): void {
    gs.warn('ClaimValidationGuard abort [' + gs.getUserName() + ']: ' + msg)
    gs.addErrorMessage(msg)
    current.setAbortAction(true)
}

function isTruthyFlag(val: string | null | undefined): boolean {
    return val === '1' || val === 'true'
}

/** Desk roles take items straight into custody and may act on someone else's behalf. */
export function isDeskUser(): boolean {
    return (
        gs.hasRole('admin') ||
        gs.hasRole('x_2334487_lost_and.admin') ||
        gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
        gs.hasRole('x_2334487_lost_and.staff') ||
        gs.hasRole('x_2334487_lost_and.security')
    )
}

/** Physical verification at the desk: photo ID checked, ID type recorded, owner confirmed the item in person. */
export function physicalCheckDone(current: GlideRecord): boolean {
    return isTruthyFlag(current.getValue('id_checked')) &&
        !!String(current.getValue('id_type') || '') &&
        isTruthyFlag(current.getValue('item_confirmed'))
}

/**
 * Enforce claim integrity before insert and update:
 * - New claims default claimant to current user (unless desk walk-in override specifies another claimant) and must start in submitted.
 * - Non-override claims require an accepted match between lost_item and found_item, with lost_item.reporter == claimant.
 * - Desk overrides require desk/staff/security/admin role and a non-empty override_reason.
 * - At most one submitted or approved claim may exist per found_item across all users.
 * - Approver (and actor transitioning to approved/completed) must not equal claimant or lost_item.reporter.
 * - Valid verification_state transitions only: submitted -> approved|rejected, approved -> completed.
 * - Completing a claim needs the physical check at collection (photo ID checked and recorded, item confirmed in person).
 */
export function validateClaimBeforeSave(current: GlideRecord, previous: GlideRecord): void {
    var userId = gs.getUserID()
    var isDesk = isDeskUser()

    var foundId = String(current.getValue('found_item') || '')
    var lostId = String(current.getValue('lost_item') || '')
    var isOverride = isTruthyFlag(current.getValue('desk_override'))
    var overrideReason = String(current.getValue('override_reason') || '').trim()

    if (!foundId) {
        abortClaim(current, 'A found item is required to create or update a claim.')
        return
    }

    var grFound = new GlideRecord('x_2334487_lost_and_found_item')
    if (!grFound.get(foundId)) {
        abortClaim(current, 'Referenced found item does not exist: ' + foundId)
        return
    }

    if (current.isNewRecord()) {
        // Enforce claimant = current user unless an authorized desk walk-in override explicitly sets a claimant
        if (!isDesk || !isOverride || !current.getValue('claimant')) {
            current.setValue('claimant', userId)
        }

        var initState = String(current.getValue('verification_state') || 'submitted')
        if (!current.getValue('verification_state')) {
            current.setValue('verification_state', 'submitted')
        } else if (initState !== 'submitted') {
            abortClaim(current, 'New claims must start in Submitted state (got ' + initState + ').')
            return
        }

        if (String(current.getValue('proof_of_ownership') || '').trim().length < 20) {
            abortClaim(current, 'Proof of ownership must be at least 20 characters.')
            return
        }

        var fState = String(grFound.getValue('state') || '')
        if (fState !== 'stored' && fState !== 'matched') {
            abortClaim(current, 'This found item is not available to claim (current state: ' + fState + ').')
            return
        }

        if (isOverride) {
            if (!isDesk) {
                abortClaim(current, 'Only desk, staff, security, or admin users may submit a Desk Walk-In Override claim.')
                return
            }
            if (!overrideReason) {
                abortClaim(current, 'Desk Walk-In Override claims require an override note.')
                return
            }
        } else {
            if (!lostId) {
                abortClaim(current, 'A linked lost item with an accepted match is required to submit a claim.')
                return
            }
            var grLostInsert = new GlideRecord('x_2334487_lost_and_lost_item')
            var insertClaimantId = String(current.getValue('claimant') || userId)
            if (!grLostInsert.get(lostId) || String(grLostInsert.getValue('reporter') || '') !== insertClaimantId) {
                abortClaim(current, 'Claims may only be submitted against a lost item reported by the claimant. lost=' + lostId + ', reporter=' + (grLostInsert.isValidRecord() ? grLostInsert.getValue('reporter') : 'none') + ', claimant=' + insertClaimantId)
                return
            }
            var grMatch = new GlideRecord('x_2334487_lost_and_match')
            grMatch.addQuery('lost_item', lostId)
            grMatch.addQuery('found_item', foundId)
            grMatch.addQuery('status', 'accepted')
            grMatch.setLimit(1)
            grMatch.query()
            if (!grMatch.next()) {
                abortClaim(current, 'An accepted Match Suggestion is required before claiming this found item. lost=' + lostId + ', found=' + foundId)
                return
            }
        }
    } else {
        // Update guards: forbid changing claimant or found_item, enforce valid state transitions
        if (previous) {
            if (String(previous.getValue('claimant') || '') !== String(current.getValue('claimant') || '')) {
                abortClaim(current, 'Claimant cannot be changed after claim submission.')
                return
            }
            if (String(previous.getValue('found_item') || '') !== foundId) {
                abortClaim(current, 'Found item cannot be changed after claim submission.')
                return
            }
        }

        var oldState = previous ? String(previous.getValue('verification_state') || '') : ''
        var newState = String(current.getValue('verification_state') || '')
        if (newState !== oldState) {
            var validTransition =
                (oldState === 'submitted' && (newState === 'approved' || newState === 'rejected')) ||
                (oldState === 'approved' && newState === 'completed')
            if (!validTransition) {
                abortClaim(current, 'Invalid claim state transition from ' + oldState + ' to ' + newState + '.')
                return
            }
            if (newState === 'completed' && !physicalCheckDone(current)) {
                abortClaim(current, 'Before completing the handover, check the photo ID of the person collecting, choose the ID shown, and confirm the owner recognised the item in person.')
                return
            }
        }
    }

    var claimantId = String(current.getValue('claimant') || (current.isNewRecord() ? userId : ''))
    var currentState = String(current.getValue('verification_state') || 'submitted')

    // Single active (submitted or approved) claim per found_item across ALL users
    if (currentState === 'submitted' || currentState === 'approved') {
        var grOther = new GlideRecord('x_2334487_lost_and_claim')
        grOther.addQuery('found_item', foundId)
        grOther.addQuery('verification_state', 'IN', 'submitted,approved')
        if (!current.isNewRecord()) {
            grOther.addQuery('sys_id', '!=', current.getUniqueValue())
        }
        grOther.setLimit(1)
        grOther.query()
        if (grOther.next()) {
            abortClaim(current, 'Found item already has an active claim (' + (grOther.getValue('number') || '') + ').')
            return
        }
    }

    // Forbid self-approval: approver (and acting approver on approved/completed) must not equal claimant or lost_item.reporter
    var reporterId = ''
    if (lostId) {
        var grLostCheck = new GlideRecord('x_2334487_lost_and_lost_item')
        if (grLostCheck.get(lostId)) {
            reporterId = String(grLostCheck.getValue('reporter') || '')
        }
    }

    var approverId = String(current.getValue('approver') || '')
    var isDecisionUpdate = !current.isNewRecord() && previous &&
        String(previous.getValue('verification_state') || '') !== currentState &&
        (currentState === 'approved' || currentState === 'completed')

    if (isDecisionUpdate && !approverId) {
        approverId = userId
        current.setValue('approver', approverId)
    }

    if (approverId) {
        if (approverId === claimantId) {
            abortClaim(current, 'Approver cannot be the same user as the claimant.')
            return
        }
        if (reporterId && approverId === reporterId) {
            abortClaim(current, 'Approver cannot be the same user as the lost item reporter.')
            return
        }
    }

    if (isDecisionUpdate) {
        if (userId === claimantId || (reporterId && userId === reporterId)) {
            abortClaim(current, 'You cannot approve or complete a claim for your own report or claim.')
            return
        }
    }

    // Populate reviewed_by and reviewed_on whenever a claim verification_state transitions
    if (!current.isNewRecord() && previous && String(previous.getValue('verification_state') || '') !== currentState) {
        current.setValue('reviewed_by', userId)
        current.setValue('reviewed_on', new GlideDateTime())
    }
}
