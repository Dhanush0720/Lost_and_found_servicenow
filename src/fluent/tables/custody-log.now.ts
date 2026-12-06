import '@servicenow/sdk/global'
import { Table, ReferenceColumn, ChoiceColumn, DateTimeColumn, StringColumn } from '@servicenow/sdk/core'

export const x_2334487_lost_and_custody_log = Table({
    name: 'x_2334487_lost_and_custody_log',
    label: 'Custody Log',
    isExtensible: false,
    allowWebServiceAccess: true,
    accessibleFrom: 'public',
    actions: { read: true, create: false, update: false, delete: false },
    schema: {
        found_item: ReferenceColumn({
            label: 'Found item',
            referenceTable: 'x_2334487_lost_and_found_item',
            mandatory: true,
        }),
        event: ChoiceColumn({
            label: 'Event',
            choices: {
                received: { label: 'Received', value: 'received' },
                stored: { label: 'Stored', value: 'stored' },
                released: { label: 'Released', value: 'released' },
                returned: { label: 'Returned', value: 'returned' },
                disposal_review: { label: 'Flagged for disposal', value: 'disposal_review' },
                disposed: { label: 'Disposed', value: 'disposed' },
                retention_extended: { label: 'Retention extended', value: 'retention_extended' },
            },
            dropdown: 'dropdown_with_none',
        }),
        handled_by: ReferenceColumn({
            label: 'Handled by',
            referenceTable: 'sys_user',
        }),
        timestamp: DateTimeColumn({
            label: 'Timestamp',
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 254,
        }),
    },
})

