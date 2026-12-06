import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { roleAdmin, roleStaff, roleSecurity, roleStudent, lostFoundAdmin, roleAuditor } from './roles.now'

// Re-export roles for convenience
export { roleAdmin, roleStaff, roleSecurity, roleStudent, lostFoundAdmin, roleAuditor }

// ════════════════════════════════════════════════════
// LOCATION — Everyone can read; admins and staff can manage
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_location_read'],
    type: 'record',
    table: 'x_2334487_lost_and_location',
    operation: 'read',
    securityAttribute: 'user_is_authenticated',
    adminOverrides: true,
    description: 'Everyone can read locations',
})

Acl({
    $id: Now.ID['acl_location_create'],
    type: 'record',
    table: 'x_2334487_lost_and_location',
    operation: 'create',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can create locations',
})

Acl({
    $id: Now.ID['acl_location_write'],
    type: 'record',
    table: 'x_2334487_lost_and_location',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can edit locations',
})

Acl({
    $id: Now.ID['acl_location_delete'],
    type: 'record',
    table: 'x_2334487_lost_and_location',
    operation: 'delete',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can delete locations',
})

// ════════════════════════════════════════════════════
// LOST ITEM — Students/staff/security/admin can create; auditors have read-only access
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_lost_item_create'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    operation: 'create',
    roles: [roleStudent, roleStaff, roleSecurity, lostFoundAdmin, roleAdmin],
    adminOverrides: true,
    description: 'Students, staff, security, and admins can create Lost Items (auditor excluded)',
})

Acl({
    $id: Now.ID['acl_lost_item_read'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleAuditor, roleStudent],
    adminOverrides: true,
    description: 'Admins, staff, and auditors can read all Lost Items; reporters can read their own',
    script: `
        answer = gs.hasRole('x_2334487_lost_and.admin') ||
                 gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
                 gs.hasRole('x_2334487_lost_and.staff') ||
                 gs.hasRole('x_2334487_lost_and.auditor') ||
                 current.getValue('reporter') == gs.getUserID();
    `,
})

Acl({
    $id: Now.ID['acl_lost_item_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleStudent],
    adminOverrides: true,
    description: 'Admins and staff can edit all Lost Items; reporters can edit allowed fields on their own (auditor excluded)',
    script: `
        answer = !gs.hasRole('x_2334487_lost_and.auditor') && (
                 gs.hasRole('x_2334487_lost_and.admin') ||
                 gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
                 gs.hasRole('x_2334487_lost_and.staff') ||
                 current.getValue('reporter') == gs.getUserID()
        );
    `,
})

Acl({
    $id: Now.ID['acl_lost_item_delete'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    operation: 'delete',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can delete Lost Items',
})

// ════════════════════════════════════════════════════
// FOUND ITEM — Students/staff/security/admin can create; visible to desk/staff/security/admin/auditor
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_found_item_create'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    operation: 'create',
    roles: [roleStudent, roleStaff, roleSecurity, lostFoundAdmin, roleAdmin],
    adminOverrides: true,
    description: 'Students, staff, security, and admins can create/log Found Items (auditor excluded)',
})

Acl({
    $id: Now.ID['acl_found_item_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'Admins, desk staff, college staff, security, and auditors can read Found Items',
})

Acl({
    $id: Now.ID['acl_found_item_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Admins, desk staff, college staff, and security can edit Found Items',
})

Acl({
    $id: Now.ID['acl_found_item_delete'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    operation: 'delete',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can delete Found Items',
})

// ════════════════════════════════════════════════════
// MATCH SUGGESTION — visible to desk role, staff, admin, and auditor
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_match_read'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleAuditor],
    adminOverrides: true,
    description: 'Admins, desk staff, staff, and auditors can read Match Suggestions',
})

Acl({
    $id: Now.ID['acl_match_write'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff],
    adminOverrides: true,
    description: 'Admins, desk staff, and staff can edit Match Suggestions',
})

Acl({
    $id: Now.ID['acl_match_create'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    operation: 'create',
    roles: [roleAdmin, lostFoundAdmin, roleStaff],
    adminOverrides: true,
    description: 'Admins, desk staff, and staff can create Match Suggestions',
})

Acl({
    $id: Now.ID['acl_match_delete'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    operation: 'delete',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can delete Match Suggestions',
})

// ════════════════════════════════════════════════════
// CLAIM — Students/staff/security/admin can create; claimants/ops/auditor can read
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_claim_create'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    operation: 'create',
    roles: [roleStudent, roleStaff, roleSecurity, lostFoundAdmin, roleAdmin],
    adminOverrides: true,
    description: 'Students, staff, security, and admins can create Claims (auditor excluded)',
})

Acl({
    $id: Now.ID['acl_claim_read'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor, roleStudent],
    adminOverrides: true,
    description: 'Admins, staff, security, and auditors can read all Claims; claimants can read their own',
    script: `
        answer = gs.hasRole('x_2334487_lost_and.admin') ||
                 gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
                 gs.hasRole('x_2334487_lost_and.staff') ||
                 gs.hasRole('x_2334487_lost_and.security') ||
                 gs.hasRole('x_2334487_lost_and.auditor') ||
                 current.getValue('claimant') == gs.getUserID();
    `,
})

Acl({
    $id: Now.ID['acl_claim_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Desk staff, security, and admins can update Claims during verification and handover',
})

Acl({
    $id: Now.ID['acl_claim_delete'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    operation: 'delete',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can delete Claims',
})

// ════════════════════════════════════════════════════
// CUSTODY LOG — Append-only (create + read only; write & delete denied even for admin)
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_custody_log_read'],
    type: 'record',
    table: 'x_2334487_lost_and_custody_log',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'Admins, desk staff, staff, security, and auditors can read Custody Logs',
})

Acl({
    $id: Now.ID['acl_custody_log_create'],
    type: 'record',
    table: 'x_2334487_lost_and_custody_log',
    operation: 'create',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Admins, desk staff, staff, and security can create Custody Logs',
})

Acl({
    $id: Now.ID['acl_custody_log_deny_write'],
    type: 'record',
    table: 'x_2334487_lost_and_custody_log',
    operation: 'write',
    decisionType: 'deny',
    securityAttribute: 'user_is_authenticated',
    adminOverrides: false,
    description: 'Custody Log is strictly immutable: deny write for everyone including admin',
})

Acl({
    $id: Now.ID['acl_custody_log_deny_delete'],
    type: 'record',
    table: 'x_2334487_lost_and_custody_log',
    operation: 'delete',
    decisionType: 'deny',
    securityAttribute: 'user_is_authenticated',
    adminOverrides: false,
    description: 'Custody Log is strictly immutable: deny delete for everyone including admin',
})

// ════════════════════════════════════════════════════
// FIELD-LEVEL WRITE ACLs — Protect system & workflow-controlled fields
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_lost_item_number_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'number',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'Only admin can edit auto-generated Lost Item number',
})

Acl({
    $id: Now.ID['acl_lost_item_reporter_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'reporter',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can edit Lost Item reporter',
})

Acl({
    $id: Now.ID['acl_lost_item_state_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'state',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff],
    adminOverrides: true,
    description: 'Only staff and admins can change Lost Item state (reporters cannot)',
})

Acl({
    $id: Now.ID['acl_found_item_number_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'number',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'Only admin can edit auto-generated Found Item number',
})

Acl({
    $id: Now.ID['acl_found_item_logged_by_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'logged_by',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can edit Found Item logged_by',
})

Acl({
    $id: Now.ID['acl_found_item_state_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'state',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Only desk staff, security, and admins can change Found Item state',
})

Acl({
    $id: Now.ID['acl_claim_number_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    field: 'number',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'Only admin can edit auto-generated Claim number',
})

Acl({
    $id: Now.ID['acl_claim_claimant_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    field: 'claimant',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only admins can edit Claim claimant',
})

Acl({
    $id: Now.ID['acl_claim_approver_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    field: 'approver',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Only desk staff, security, and admins can set Claim approver',
})

Acl({
    $id: Now.ID['acl_claim_verification_state_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    field: 'verification_state',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Only desk staff, security, and admins can transition Claim verification_state',
})

Acl({
    $id: Now.ID['acl_claim_desk_override_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    field: 'desk_override',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Only desk staff, security, and admins can set desk_override',
})

Acl({
    $id: Now.ID['acl_claim_override_reason_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    field: 'override_reason',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Only desk staff, security, and admins can set override_reason',
})

Acl({
    $id: Now.ID['acl_match_confidence_score_write'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    field: 'confidence_score',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'Only admin/system can write Match confidence_score',
})

Acl({
    $id: Now.ID['acl_match_band_write'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    field: 'band',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'Only admin/system can write Match confidence band',
})

Acl({
    $id: Now.ID['acl_match_status_write'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    field: 'status',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff],
    adminOverrides: true,
    description: 'Only staff and admins can accept/reject Match status',
})
