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
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor, roleStudent],
    adminOverrides: true,
    description: 'Admins, desk staff, staff, security, and auditors read all Found Items; owners read a Found Item only after their claim on it is approved',
    script: `
        answer = (function() {
            if (gs.hasRole('x_2334487_lost_and.admin') ||
                gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
                gs.hasRole('x_2334487_lost_and.staff') ||
                gs.hasRole('x_2334487_lost_and.security') ||
                gs.hasRole('x_2334487_lost_and.auditor')) {
                return true;
            }
            // Owners read the full Found Item only after their claim is approved (LF-06)
            var grC = new GlideRecord('x_2334487_lost_and_claim');
            grC.addQuery('found_item', current.getUniqueValue());
            grC.addQuery('claimant', gs.getUserID());
            grC.addQuery('verification_state', 'IN', 'approved,completed');
            grC.setLimit(1);
            grC.query();
            return grC.next();
        })();
    `,
})

Acl({
    $id: Now.ID['acl_found_item_storage_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'storage_location',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor, roleStudent],
    adminOverrides: true,
    description: 'Ops/auditor read storage_location anytime; matched owners read storage_location only after Claim is approved or completed',
    script: `
        answer = (function() {
            if (gs.hasRole('x_2334487_lost_and.admin') ||
                gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
                gs.hasRole('x_2334487_lost_and.staff') ||
                gs.hasRole('x_2334487_lost_and.security') ||
                gs.hasRole('x_2334487_lost_and.auditor')) {
                return true;
            }
            var grC = new GlideRecord('x_2334487_lost_and_claim');
            grC.addQuery('found_item', current.getUniqueValue());
            grC.addQuery('claimant', gs.getUserID());
            grC.addQuery('verification_state', 'IN', 'approved,completed');
            grC.setLimit(1);
            grC.query();
            return grC.next();
        })();
    `,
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
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleStudent],
    adminOverrides: true,
    description: 'Desk staff, security, and admins can update Claims; students can set initial claim fields only on insert (system/workflow fields guarded by field ACLs)',
    script: `
        answer = !gs.hasRole('x_2334487_lost_and.auditor') && (
            gs.hasRole('x_2334487_lost_and.admin') ||
            gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
            gs.hasRole('x_2334487_lost_and.staff') ||
            gs.hasRole('x_2334487_lost_and.security') ||
            current.isNewRecord()
        );
    `,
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

Acl({
    $id: Now.ID['acl_lost_item_matched_on_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'matched_on',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'System/admin only write ACL for Lost Item matched_on',
})

Acl({
    $id: Now.ID['acl_lost_item_returned_on_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'returned_on',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'System/admin only write ACL for Lost Item returned_on',
})

Acl({
    $id: Now.ID['acl_found_item_matched_on_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'matched_on',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'System/admin only write ACL for Found Item matched_on',
})

Acl({
    $id: Now.ID['acl_found_item_returned_on_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'returned_on',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'System/admin only write ACL for Found Item returned_on',
})

Acl({
    $id: Now.ID['acl_match_reviewed_by_write'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    field: 'reviewed_by',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff],
    adminOverrides: true,
    description: 'Desk staff and admins write Match reviewed_by',
})

Acl({
    $id: Now.ID['acl_match_reviewed_on_write'],
    type: 'record',
    table: 'x_2334487_lost_and_match',
    field: 'reviewed_on',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff],
    adminOverrides: true,
    description: 'Desk staff and admins write Match reviewed_on',
})

Acl({
    $id: Now.ID['acl_claim_reviewed_by_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    field: 'reviewed_by',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Ops/desk roles and admins write Claim reviewed_by',
})

Acl({
    $id: Now.ID['acl_claim_reviewed_on_write'],
    type: 'record',
    table: 'x_2334487_lost_and_claim',
    field: 'reviewed_on',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    adminOverrides: true,
    description: 'Ops/desk roles and admins write Claim reviewed_on',
})

// ════════════════════════════════════════════════════
// ATTACHMENTS — Photos strictly visible only to desk staff/security/auditor/admin or matched owner / reporter
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_sys_attachment_lf_read'],
    type: 'record',
    table: 'sys_attachment',
    operation: 'read',
    condition: 'table_name=x_2334487_lost_and_found_item^ORtable_name=x_2334487_lost_and_lost_item^EQ',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor, roleStudent],
    adminOverrides: true,
    description: 'Restrict Lost & Found photo attachments strictly to desk staff/ops/auditor or the matched owner / reporter',
    script: `
        answer = (function() {
            if (gs.hasRole('x_2334487_lost_and.admin') ||
                gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
                gs.hasRole('x_2334487_lost_and.staff') ||
                gs.hasRole('x_2334487_lost_and.security') ||
                gs.hasRole('x_2334487_lost_and.auditor')) {
                return true;
            }
            var tName = String(current.getValue('table_name') || '');
            var tId = String(current.getValue('table_sys_id') || '');
            if (!tId) return false;
            if (tName === 'x_2334487_lost_and_found_item') {
                // Found-item photos are released to the owner only after claim approval (LF-06)
                var grC = new GlideRecord('x_2334487_lost_and_claim');
                grC.addQuery('found_item', tId);
                grC.addQuery('claimant', gs.getUserID());
                grC.addQuery('verification_state', 'IN', 'approved,completed');
                grC.setLimit(1);
                grC.query();
                return grC.next();
            }
            if (tName === 'x_2334487_lost_and_lost_item') {
                var grL = new GlideRecord('x_2334487_lost_and_lost_item');
                return grL.get(tId) && String(grL.getValue('reporter') || '') === gs.getUserID();
            }
            return false;
        })();
    `,
})

// ════════════════════════════════════════════════════
// FIELD-LEVEL READ ACLs — Finder identity is visible to desk roles and auditors only (LF-03)
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_found_item_wa_phone_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'wa_phone',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'Finder WhatsApp phone is visible to desk roles and auditors only, never to the matched owner',
})

Acl({
    $id: Now.ID['acl_found_item_wa_sender_name_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'wa_sender_name',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'Finder WhatsApp name is visible to desk roles and auditors only, never to the matched owner',
})

Acl({
    $id: Now.ID['acl_found_item_wa_message_id_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'wa_message_id',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'WhatsApp message id is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_found_item_logged_by_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'logged_by',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'Finder identity (logged_by) is visible to desk roles and auditors only, never to the matched owner',
})

// ════════════════════════════════════════════════════
// REGISTRATION REQUEST — desk reviews; only Lost & Found admins delete. Created by the public portal widget server-side.
// ════════════════════════════════════════════════════
Acl({
    $id: Now.ID['acl_registration_read'],
    type: 'record',
    table: 'x_2334487_lost_and_registration',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleAuditor],
    adminOverrides: true,
    description: 'Desk staff, admins and auditors can read registration requests',
})

Acl({
    $id: Now.ID['acl_registration_write'],
    type: 'record',
    table: 'x_2334487_lost_and_registration',
    operation: 'write',
    roles: [roleAdmin, lostFoundAdmin, roleStaff],
    adminOverrides: true,
    description: 'Desk staff and admins can approve or reject registrations (role rules enforced by the decision guard BR)',
})

Acl({
    $id: Now.ID['acl_registration_delete'],
    type: 'record',
    table: 'x_2334487_lost_and_registration',
    operation: 'delete',
    roles: [roleAdmin, lostFoundAdmin],
    adminOverrides: true,
    description: 'Only Lost & Found admins can delete registration requests',
})

// ════════════════════════════════════════════════════
// AI PHOTO FIELDS — The AI description reveals what the photo shows, so it gets the same protection
// as the photos: desk roles and auditors read it; only the photo describer (server script) writes it
// ════════════════════════════════════════════════════

Acl({
    $id: Now.ID['acl_lost_item_ai_photo_description_read'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'ai_photo_description',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'AI photo analysis is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_lost_item_ai_photo_description_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'ai_photo_description',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'AI photo analysis is written by the photo describer only',
})

Acl({
    $id: Now.ID['acl_lost_item_ai_photo_tags_read'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'ai_photo_tags',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'AI photo analysis is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_lost_item_ai_photo_tags_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'ai_photo_tags',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'AI photo analysis is written by the photo describer only',
})

Acl({
    $id: Now.ID['acl_lost_item_ai_photo_status_read'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'ai_photo_status',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'AI photo analysis is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_lost_item_ai_photo_status_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'ai_photo_status',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'AI photo analysis is written by the photo describer only',
})

Acl({
    $id: Now.ID['acl_lost_item_ai_photo_source_read'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'ai_photo_source',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'AI photo analysis is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_lost_item_ai_photo_source_write'],
    type: 'record',
    table: 'x_2334487_lost_and_lost_item',
    field: 'ai_photo_source',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'AI photo analysis is written by the photo describer only',
})

Acl({
    $id: Now.ID['acl_found_item_ai_photo_description_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'ai_photo_description',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'AI photo analysis is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_found_item_ai_photo_description_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'ai_photo_description',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'AI photo analysis is written by the photo describer only',
})

Acl({
    $id: Now.ID['acl_found_item_ai_photo_tags_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'ai_photo_tags',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'AI photo analysis is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_found_item_ai_photo_tags_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'ai_photo_tags',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'AI photo analysis is written by the photo describer only',
})

Acl({
    $id: Now.ID['acl_found_item_ai_photo_status_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'ai_photo_status',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'AI photo analysis is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_found_item_ai_photo_status_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'ai_photo_status',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'AI photo analysis is written by the photo describer only',
})

Acl({
    $id: Now.ID['acl_found_item_ai_photo_source_read'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'ai_photo_source',
    operation: 'read',
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    adminOverrides: true,
    description: 'AI photo analysis is visible to desk roles and auditors only',
})

Acl({
    $id: Now.ID['acl_found_item_ai_photo_source_write'],
    type: 'record',
    table: 'x_2334487_lost_and_found_item',
    field: 'ai_photo_source',
    operation: 'write',
    roles: [roleAdmin],
    adminOverrides: true,
    description: 'AI photo analysis is written by the photo describer only',
})
