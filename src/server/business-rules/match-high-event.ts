import { GlideRecord, gs } from '@servicenow/glide'
import { MATCH_HIGH_EVENT } from './events.ts'

/**
 * Async, once per suggestion reaching High (by rule score or AI re-rank). The event drives the
 * reporter and desk email notifications (parm1 = confidence score).
 */
export function onMatchBecameHigh(current: GlideRecord, _previous: GlideRecord): void {
    gs.eventQueue(MATCH_HIGH_EVENT, current, String(current.getValue('confidence_score') || ''), '')
}
