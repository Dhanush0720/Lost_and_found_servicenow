import '@servicenow/sdk/global'
import { Record, CrossScopePrivilege } from '@servicenow/sdk/core'
import { roleStudent, roleStaff } from './roles.now'

/**
 * Approved registrations are added to one of these groups; the group grants the app role.
 * (Group membership instead of direct sys_user_has_role inserts keeps role grants auditable in one place.)
 */
export const groupStudents = Record({
    $id: Now.ID['group_lf_students'],
    table: 'sys_user_group',
    data: {
        name: 'Lost & Found - Students',
        description: 'Students approved through Lost & Found self-registration',
        active: true,
    },
})

export const groupDesk = Record({
    $id: Now.ID['group_lf_desk'],
    table: 'sys_user_group',
    data: {
        name: 'Lost & Found - Desk Staff',
        description: 'Lost & Found desk staff; receives registration, claim and review alerts',
        active: true,
    },
})

Record({
    $id: Now.ID['group_role_lf_students'],
    table: 'sys_group_has_role',
    data: { group: groupStudents, role: roleStudent, inherits: true },
})

Record({
    $id: Now.ID['group_role_lf_desk'],
    table: 'sys_group_has_role',
    data: { group: groupDesk, role: roleStaff, inherits: true },
})

// Cross-scope access this app needs on platform tables (reviewable under System Applications > Cross scope privileges)
CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_read'],
    status: 'allowed',
    operation: 'read',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'sys_user',
})

CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_create'],
    status: 'allowed',
    operation: 'create',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'sys_user',
})

CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_write'],
    status: 'allowed',
    operation: 'write',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'sys_user',
})

CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_grmember_read'],
    status: 'allowed',
    operation: 'read',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'sys_user_grmember',
})

CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_grmember_create'],
    status: 'allowed',
    operation: 'create',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'sys_user_grmember',
})

CrossScopePrivilege({
    $id: Now.ID['xsp_sys_user_group_read'],
    status: 'allowed',
    operation: 'read',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'sys_user_group',
})


// Demo: the instance admin is a desk group member so approvals and desk emails can be tried immediately
Record({
    $id: Now.ID['demo_admin_in_desk_group'],
    $meta: { installMethod: 'demo' },
    table: 'sys_user_grmember',
    data: { group: groupDesk, user: '6816f79cc0a8016401c5a33be04be441' },
})

// Desk console lists and decides the signed-in desk member's own disposal approvals (sysapproval_approver)
CrossScopePrivilege({
    $id: Now.ID['xsp_sysapproval_approver_read'],
    status: 'allowed',
    operation: 'read',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'sysapproval_approver',
})

CrossScopePrivilege({
    $id: Now.ID['xsp_sysapproval_approver_write'],
    status: 'allowed',
    operation: 'write',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'sysapproval_approver',
})
