import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, MultiLineTextColumn, ChoiceColumn, BooleanColumn, DateTimeColumn } from '@servicenow/sdk/core'

export const x_2334487_lost_and_claim = Table({
    name: 'x_2334487_lost_and_claim',
    label: 'Claim',
    isExtensible: false,
    audit: true,
    allowWebServiceAccess: true,
    accessibleFrom: 'public',
    actions: { read: true, create: false, update: false, delete: false },
    // Starts above the fixed numbers the demo records in sample-items.now.ts use (1001-2022)
    // so the counter never hands out a number a demo record already holds.
    autoNumber: {
        prefix: 'CLM',
        number: 10000,
        numberOfDigits: 7,
    },
    schema: {
        number: StringColumn({
            label: 'Number',
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        lost_item: ReferenceColumn({
            label: 'Lost item',
            referenceTable: 'x_2334487_lost_and_lost_item',
            mandatory: false,
        }),
        found_item: ReferenceColumn({
            label: 'Found item',
            referenceTable: 'x_2334487_lost_and_found_item',
            mandatory: true,
        }),
        claimant: ReferenceColumn({
            label: 'Claimant',
            referenceTable: 'sys_user',
            default: 'javascript:gs.getUserID()',
        }),
        proof_of_ownership: MultiLineTextColumn({
            label: 'Proof of ownership',
            mandatory: true,
            maxLength: 4000,
        }),
        verification_state: ChoiceColumn({
            label: 'Verification state',
            default: 'submitted',
            choices: {
                submitted: { label: 'Submitted', value: 'submitted' },
                approved: { label: 'Approved', value: 'approved' },
                rejected: { label: 'Rejected', value: 'rejected' },
                completed: { label: 'Completed', value: 'completed' },
            },
            dropdown: 'dropdown_with_none',
        }),
        approver: ReferenceColumn({
            label: 'Approver',
            referenceTable: 'sys_user',
        }),
        desk_override: BooleanColumn({
            label: 'Desk walk-in override',
            default: false,
        }),
        override_reason: StringColumn({
            label: 'Desk override note',
            maxLength: 500,
        }),
        assignment_group: ReferenceColumn({
            label: 'Assignment group',
            referenceTable: 'sys_user_group',
        }),
        reviewed_by: ReferenceColumn({
            label: 'Reviewed by',
            referenceTable: 'sys_user',
        }),
        reviewed_on: DateTimeColumn({
            label: 'Reviewed on',
        }),
        id_checked: BooleanColumn({
            label: 'Photo ID checked at collection',
            default: false,
        }),
        id_type: ChoiceColumn({
            label: 'ID shown',
            choices: {
                college_id: { label: 'College ID card', value: 'college_id' },
                government_id: { label: 'Government photo ID', value: 'government_id' },
                other: { label: 'Other photo ID', value: 'other' },
            },
            dropdown: 'dropdown_with_none',
        }),
        item_confirmed: BooleanColumn({
            label: 'Owner confirmed the item in person',
            default: false,
        }),
    },
})

