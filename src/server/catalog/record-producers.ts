import { gs } from '@servicenow/glide'
import { isDeskUser } from '../business-rules/claim-validation.ts'

/**
 * Pre-insert script of "Report a lost item". Variables map to fields with mapToField;
 * the reporter and state are set here so a catalog submission ends up exactly like a portal report.
 */
export function prepareLostReport(_producer: any, current: any): void {
    current.setValue('reporter', gs.getUserID())
    current.setValue('state', 'open')
}

/**
 * Pre-insert script of "Hand in a found item". Desk roles take the item into custody at once;
 * anyone else must still bring it to the desk, so it waits in Awaiting desk drop-off.
 */
export function prepareFoundHandIn(_producer: any, current: any): void {
    current.setValue('logged_by', gs.getUserID())
    current.setValue('state', isDeskUser() ? 'stored' : 'pending_dropoff')
    current.setValue('storage_location', 'Lost and Found Office')
}
