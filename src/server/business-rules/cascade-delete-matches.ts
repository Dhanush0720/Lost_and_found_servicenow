import { GlideRecord } from '@servicenow/glide'

/**
 * Remove any Match Suggestion rows referencing a Lost Item before deletion so no orphans remain.
 */
export function onLostItemDeleted(current: GlideRecord, _previous: GlideRecord): void {
    var lostId = String(current.getUniqueValue() || '')
    if (!lostId) return
    var grMatch = new GlideRecord('x_2334487_lost_and_match')
    grMatch.addQuery('lost_item', lostId)
    grMatch.query()
    while (grMatch.next()) {
        grMatch.deleteRecord()
    }
}

/**
 * Remove any Match Suggestion rows referencing a Found Item before deletion so no orphans remain.
 */
export function onFoundItemDeleted(current: GlideRecord, _previous: GlideRecord): void {
    var foundId = String(current.getUniqueValue() || '')
    if (!foundId) return
    var grMatch = new GlideRecord('x_2334487_lost_and_match')
    grMatch.addQuery('found_item', foundId)
    grMatch.query()
    while (grMatch.next()) {
        grMatch.deleteRecord()
    }
}
