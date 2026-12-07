import { gs } from '@servicenow/glide'
import { DESK_GROUP, groupId } from './registration.ts'

/** Before insert on Found Item and Claim: route new work to the Desk Staff group unless a group was chosen. */
export function routeToDeskGroup(current: any, _previous: any): void {
    if (current.getValue('assignment_group')) return
    var gid = groupId(DESK_GROUP)
    if (gid) current.setValue('assignment_group', gid)
    else gs.warn('Desk routing: group not found: ' + DESK_GROUP)
}
