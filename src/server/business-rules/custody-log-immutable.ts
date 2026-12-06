import { gs, GlideRecord } from '@servicenow/glide'

/**
 * Prevent modification or deletion of Custody Log entries.
 * Narrow exception: allow background (non-interactive) retention jobs to delete expired rows ONLY when
 * system property 'x_2334487_lost_and.retention.purge_enabled' is explicitly set to 'true' (defaults to false).
 */
export function enforceCustodyLogImmutability(current: GlideRecord, _previous: GlideRecord): void {
    var purgeEnabled = String(gs.getProperty('x_2334487_lost_and.retention.purge_enabled', 'false') || 'false') === 'true'
    var isNonInteractiveAdmin =
        !gs.isInteractive() &&
        (gs.hasRole('admin') || gs.hasRole('x_2334487_lost_and.admin'))
    if (purgeEnabled && isNonInteractiveAdmin && String(current.operation() || '') === 'delete') {
        return
    }
    gs.addErrorMessage('Custody Log is strictly create-only and cannot be modified or deleted.')
    current.setAbortAction(true)
}
