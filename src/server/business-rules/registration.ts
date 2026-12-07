import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'

var DESK_ROLES = ['x_2334487_lost_and.staff', 'x_2334487_lost_and.lost_found_admin', 'x_2334487_lost_and.admin', 'admin']
var ADMIN_ROLES = ['x_2334487_lost_and.lost_found_admin', 'x_2334487_lost_and.admin', 'admin']

function hasAny(roles: string[]): boolean {
    for (var i = 0; i < roles.length; i++) if (gs.hasRole(roles[i])) return true
    return false
}

function abort(current: GlideRecord, msg: string): void {
    gs.addErrorMessage(msg)
    current.setAbortAction(true)
}

export function phoneTail(raw: string): string {
    var d = String(raw || '').replace(/[^0-9]/g, '')
    return d.length >= 10 ? d.slice(-10) : ''
}

/**
 * Before update on Registration Request:
 * - only pending -> approved | rejected
 * - desk staff may approve students; only Lost & Found admins may approve staff accounts
 * - rejection needs a reason; reviewer and time are stamped
 */
export function guardRegistrationDecision(current: GlideRecord, previous: GlideRecord): void {
    var oldState = previous ? String(previous.getValue('state') || '') : ''
    var newState = String(current.getValue('state') || '')
    if (oldState === newState) return
    if (oldState !== 'pending' || (newState !== 'approved' && newState !== 'rejected')) {
        abort(current, 'A registration can only move from Pending review to Approved or Rejected.')
        return
    }
    var type = String(current.getValue('user_type') || 'student')
    if (type === 'staff' ? !hasAny(ADMIN_ROLES) : !hasAny(DESK_ROLES)) {
        abort(current, type === 'staff' ? 'Only a Lost & Found admin can approve staff accounts.' : 'Only desk staff can review registrations.')
        return
    }
    if (newState === 'rejected' && !String(current.getValue('rejection_reason') || '').trim()) {
        current.setValue('rejection_reason', 'Details could not be verified by the desk')
    }
    current.setValue('reviewed_by', gs.getUserID())
    current.setValue('reviewed_on', new GlideDateTime())
}

export var DESK_GROUP = 'Lost & Found - Desk Staff'

export function groupId(name: string): string {
    var g = new GlideRecord('sys_user_group')
    return g.get('name', name) ? g.getUniqueValue() : ''
}

function addToGroup(userId: string, groupName: string): void {
    var gid = groupId(groupName)
    if (!gid) {
        gs.error('Registration: group not found: ' + groupName)
        return
    }
    var m = new GlideRecord('sys_user_grmember')
    m.addQuery('user', userId)
    m.addQuery('group', gid)
    m.setLimit(1)
    m.query()
    if (m.next()) return
    m.initialize()
    m.setValue('user', userId)
    m.setValue('group', gid)
    m.insert()
}

/**
 * Links earlier WhatsApp lost reports sent from this phone to the new account (LF-15), so the owner can
 * follow and claim them in the portal and receives email updates.
 */
export function linkWhatsAppReports(userId: string, phone: string): number {
    var tail = phoneTail(phone)
    if (!tail) return 0
    var count = 0
    var lost = new GlideRecord('x_2334487_lost_and_lost_item')
    lost.addQuery('wa_phone', 'ENDSWITH', tail)
    lost.addQuery('state', 'IN', 'open,matched')
    lost.query()
    while (lost.next()) {
        if (String(lost.getValue('reporter') || '') === userId) continue
        var rep = new GlideRecord('sys_user')
        var repOwnsPhone = lost.getValue('reporter') && rep.get(String(lost.getValue('reporter'))) &&
            phoneTail(rep.getValue('mobile_phone') || '') === tail
        if (repOwnsPhone) continue
        lost.setValue('reporter', userId)
        lost.update()
        count++
    }
    return count
}

/**
 * After update on Registration Request when the state changes:
 * approved -> activate the account, add it to the Students or Desk Staff group, link WhatsApp reports
 * rejected -> make sure the account stays inactive
 */
export function onRegistrationDecision(current: GlideRecord, previous: GlideRecord): void {
    var userId = String(current.getValue('user') || '')
    var state = String(current.getValue('state') || '')
    if (!userId) {
        gs.error('Registration ' + current.getValue('number') + ' has no user account to update.')
        return
    }
    var user = new GlideRecord('sys_user')
    if (!user.get(userId)) return

    if (state === 'approved') {
        user.setValue('active', true)
        user.setValue('locked_out', false)
        user.update()
        addToGroup(userId, String(current.getValue('user_type')) === 'staff' ? DESK_GROUP : 'Lost & Found - Students')
        var linked = linkWhatsAppReports(userId, String(current.getValue('phone') || ''))
        if (linked > 0) {
            current.setValue('linked_reports', String(linked))
            current.setWorkflow(false)
            current.update()
        }
    } else if (state === 'rejected') {
        user.setValue('active', false)
        // ServiceNow does not email inactive users, and it matches recipient addresses to user records.
        // Clear the contact details on this never-activated placeholder so the rejection email (sent to the
        // address kept on the registration record) is delivered. A re-application fills them in again.
        user.setValue('email', '')
        user.setValue('mobile_phone', '')
        user.update()
    }
    // parm1 carries the applicant email so the decision email reaches them even while the account is inactive
    gs.eventQueue('x_2334487_lost_and.registration.decided', current, String(current.getValue('email') || ''), '')
}
