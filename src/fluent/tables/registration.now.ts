import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, ChoiceColumn, DateTimeColumn, BooleanColumn } from '@servicenow/sdk/core'

/**
 * Self-registration requests from the public portal page. The password is never stored here: the portal
 * creates an inactive sys_user (password hashed by the platform) and the desk activates it on approval.
 */
export const x_2334487_lost_and_registration = Table({
    name: 'x_2334487_lost_and_registration',
    label: 'Registration Request',
    isExtensible: false,
    audit: true,
    allowWebServiceAccess: false,
    accessibleFrom: 'package_private',
    actions: { read: true, create: false, update: false, delete: false },
    autoNumber: {
        prefix: 'REG',
        number: 1000,
        numberOfDigits: 7,
    },
    schema: {
        number: StringColumn({ label: 'Number', default: 'javascript:global.getNextObjNumberPadded();' }),
        first_name: StringColumn({ label: 'First name', mandatory: true, maxLength: 40 }),
        last_name: StringColumn({ label: 'Last name', mandatory: true, maxLength: 40 }),
        email: StringColumn({ label: 'Email', mandatory: true, maxLength: 100 }),
        phone: StringColumn({ label: 'Mobile / WhatsApp number', maxLength: 20 }),
        college_id: StringColumn({ label: 'College ID (roll / employee no.)', mandatory: true, maxLength: 30 }),
        department: StringColumn({ label: 'Department', maxLength: 80 }),
        user_type: ChoiceColumn({
            label: 'Registering as',
            default: 'student',
            choices: {
                student: { label: 'Student', value: 'student' },
                staff: { label: 'Staff / Desk', value: 'staff' },
            },
            dropdown: 'dropdown_with_none',
        }),
        state: ChoiceColumn({
            label: 'State',
            default: 'pending',
            choices: {
                pending: { label: 'Pending review', value: 'pending' },
                approved: { label: 'Approved', value: 'approved' },
                rejected: { label: 'Rejected', value: 'rejected' },
            },
            dropdown: 'dropdown_with_none',
        }),
        user: ReferenceColumn({ label: 'User account', referenceTable: 'sys_user' }),
        consent_given: BooleanColumn({ label: 'Privacy consent given', default: false }),
        consent_on: DateTimeColumn({ label: 'Consent given on' }),
        reviewed_by: ReferenceColumn({ label: 'Reviewed by', referenceTable: 'sys_user' }),
        reviewed_on: DateTimeColumn({ label: 'Reviewed on' }),
        rejection_reason: StringColumn({ label: 'Rejection reason', maxLength: 200 }),
        linked_reports: StringColumn({ label: 'WhatsApp reports linked', maxLength: 10 }),
    },
})
