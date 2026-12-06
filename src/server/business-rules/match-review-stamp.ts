import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'

/**
 * Populate reviewed_by and reviewed_on whenever a Match Suggestion moves to accepted or rejected.
 */
export function stampMatchReviewFields(current: GlideRecord, previous: GlideRecord): void {
    var newStatus = String(current.getValue('status') || '')
    var oldStatus = previous ? String(previous.getValue('status') || '') : ''
    if (newStatus === oldStatus) return
    if (newStatus === 'accepted' || newStatus === 'rejected') {
        current.setValue('reviewed_by', gs.getUserID())
        current.setValue('reviewed_on', new GlideDateTime())
    }
}
