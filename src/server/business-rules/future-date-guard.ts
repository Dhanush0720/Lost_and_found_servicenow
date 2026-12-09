import { GlideDateTime, GlideRecord, gs } from '@servicenow/glide'

// Allow a few minutes for clock differences between the student's device and the instance
var TOLERANCE_MS = 10 * 60 * 1000

/**
 * A "last seen" or "found" time in the future breaks matching: a found item dated before the last-seen
 * time is treated as a date conflict and its score is capped. Someone filling in a form gets an error and
 * the save is stopped; an automatic channel (email, WhatsApp) has nobody to correct it, so the time is set
 * to now and a warning is logged instead of losing the report.
 */
function guardFutureDate(current: GlideRecord, field: string, label: string): void {
    var value = String(current.getValue(field) || '')
    if (!value) return
    var when = new GlideDateTime(value).getNumericValue()
    var now = new GlideDateTime().getNumericValue()
    if (when <= now + TOLERANCE_MS) return
    if (gs.isInteractive()) {
        gs.addErrorMessage('"' + label + '" cannot be in the future. Please enter the date and time it happened.')
        current.setAbortAction(true)
        return
    }
    gs.warn('Future ' + field + ' ' + value + ' on ' + (current.getValue('number') || 'new record') + ' was set to now.')
    current.setValue(field, new GlideDateTime().getValue())
}

export function guardLostItemDate(current: GlideRecord, _previous: GlideRecord): void {
    guardFutureDate(current, 'last_seen_date', 'When did you last see it?')
}

export function guardFoundItemDate(current: GlideRecord, _previous: GlideRecord): void {
    guardFutureDate(current, 'found_date', 'When did you find it?')
}
