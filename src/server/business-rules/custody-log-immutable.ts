import { gs, GlideRecord } from '@servicenow/glide'

/**
 * Prevent any modification or deletion of Custody Log entries, including by administrators.
 */
export function enforceCustodyLogImmutability(current: GlideRecord, _previous: GlideRecord): void {
    gs.addErrorMessage('Custody Log is strictly create-only and cannot be modified or deleted.')
    current.setAbortAction(true)
}
