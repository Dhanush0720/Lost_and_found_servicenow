import { factsUnchanged, scoreLostAgainstStoredFound } from './scoring-engine.ts'

/**
 * After insert on Lost Item: score against all Stored Found Items of the same category.
 */
export function scoreLostItemOnInsert(current: any, _previous: any): void {
    if (String(current.getValue('state') || '') !== 'open') return
    scoreLostAgainstStoredFound(current)
}

/**
 * After update on Lost Item: re-score against Stored Found Items when matching attributes change.
 * When only the photo description changed, the AI Agent's opinion is kept.
 */
export function rescoreLostItemOnUpdate(current: any, previous: any): void {
    if (String(current.getValue('state') || '') !== 'open') return
    scoreLostAgainstStoredFound(current, factsUnchanged(current, previous, ['category', 'brand', 'colour', 'last_seen_location', 'last_seen_date']))
}
