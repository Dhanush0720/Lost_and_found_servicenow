import { scoreLostAgainstStoredFound } from './scoring-engine.ts'

/**
 * After insert on Lost Item: score against all Stored Found Items of the same category.
 */
export function scoreLostItemOnInsert(current: any, _previous: any): void {
    if (String(current.getValue('state') || '') !== 'open') return
    scoreLostAgainstStoredFound(current)
}

/**
 * After update on Lost Item: re-score against Stored Found Items when matching attributes change.
 */
export function rescoreLostItemOnUpdate(current: any, _previous: any): void {
    if (String(current.getValue('state') || '') !== 'open') return
    scoreLostAgainstStoredFound(current)
}
