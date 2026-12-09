import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, MultiLineTextColumn, ReferenceColumn, DateTimeColumn } from '@servicenow/sdk/core'

export const x_2334487_lost_and_found_item = Table({
    name: 'x_2334487_lost_and_found_item',
    label: 'Found Item',
    isExtensible: false,
    audit: true,
    allowWebServiceAccess: true,
    accessibleFrom: 'public',
    actions: { read: true, create: false, update: false, delete: false },
    // Starts above the fixed numbers the demo records in sample-items.now.ts use (1001-2022)
    // so the counter never hands out a number a demo record already holds.
    autoNumber: {
        prefix: 'FOUND',
        number: 10000,
        numberOfDigits: 7,
    },
    schema: {
        number: StringColumn({
            label: 'Number',
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        logged_by: ReferenceColumn({
            label: 'Logged by',
            referenceTable: 'sys_user',
            default: 'javascript:gs.getUserID()',
        }),
        item_title: StringColumn({
            label: 'Item title',
            mandatory: true,
            maxLength: 200,
        }),
        category: ChoiceColumn({
            label: 'Category',
            mandatory: true,
            choices: {
                id_card: { label: 'ID Card', value: 'id_card' },
                laptop: { label: 'Laptop', value: 'laptop' },
                wallet: { label: 'Wallet', value: 'wallet' },
                book: { label: 'Book', value: 'book' },
                accessory: { label: 'Accessory', value: 'accessory' },
                phone: { label: 'Phone', value: 'phone' },
                keys: { label: 'Keys', value: 'keys' },
                bag: { label: 'Bag', value: 'bag' },
                other: { label: 'Other', value: 'other' },
            },
            dropdown: 'dropdown_with_none',
        }),
        brand: StringColumn({
            label: 'Brand',
            maxLength: 100,
        }),
        colour: StringColumn({
            label: 'Colour',
            maxLength: 50,
        }),
        other_details: StringColumn({
            label: 'Other category details',
            maxLength: 200,
        }),
        description: MultiLineTextColumn({
            label: 'Description',
            maxLength: 4000,
        }),
        found_location: ReferenceColumn({
            label: 'Found location',
            referenceTable: 'x_2334487_lost_and_location',
        }),
        found_date: DateTimeColumn({
            label: 'Found date',
        }),
        storage_location: StringColumn({
            label: 'Storage location',
            maxLength: 200,
        }),
        wa_message_id: StringColumn({
            label: 'WhatsApp message ID',
            maxLength: 160,
        }),
        wa_phone: StringColumn({
            label: 'WhatsApp phone',
            maxLength: 40,
        }),
        wa_sender_name: StringColumn({
            label: 'WhatsApp sender name',
            maxLength: 100,
        }),
        matched_on: DateTimeColumn({
            label: 'Matched on',
        }),
        returned_on: DateTimeColumn({
            label: 'Returned on',
        }),
        // AI Lens photo analysis (written by the photo describer, never by users)
        ai_photo_description: MultiLineTextColumn({
            label: 'AI photo description',
            maxLength: 1000,
            readOnly: true,
        }),
        ai_photo_tags: StringColumn({
            label: 'AI photo tags',
            maxLength: 500,
            readOnly: true,
        }),
        ai_photo_status: ChoiceColumn({
            label: 'AI photo status',
            readOnly: true,
            choices: {
                pending: { label: 'Pending', value: 'pending' },
                done: { label: 'Done', value: 'done' },
                no_image: { label: 'No usable image', value: 'no_image' },
                error: { label: 'Error', value: 'error' },
            },
            dropdown: 'dropdown_with_none',
        }),
        ai_photo_source: StringColumn({
            label: 'AI photo source attachment',
            maxLength: 32,
            readOnly: true,
        }),
        state: ChoiceColumn({
            label: 'State',
            default: 'stored',
            choices: {
                pending_dropoff: { label: 'Awaiting desk drop-off', value: 'pending_dropoff' },
                stored: { label: 'Stored', value: 'stored' },
                matched: { label: 'Matched', value: 'matched' },
                handover_pending: { label: 'Handover pending', value: 'handover_pending' },
                returned: { label: 'Returned', value: 'returned' },
                closed: { label: 'Closed', value: 'closed' },
                disposal_review: { label: 'Disposal review', value: 'disposal_review' },
                disposed: { label: 'Disposed', value: 'disposed' },
            },
            dropdown: 'dropdown_with_none',
        }),
        disposal_method: ChoiceColumn({
            label: 'Disposal method',
            choices: {
                donate: { label: 'Donate', value: 'donate' },
                recycle: { label: 'Recycle', value: 'recycle' },
                institution: { label: 'Hand to college admin office', value: 'institution' },
                police: { label: 'Hand to police', value: 'police' },
                destroy: { label: 'Secure destruction', value: 'destroy' },
            },
            dropdown: 'dropdown_with_none',
        }),
        assignment_group: ReferenceColumn({
            label: 'Assignment group',
            referenceTable: 'sys_user_group',
        }),
        disposal_flagged_on: DateTimeColumn({ label: 'Flagged for disposal on' }),
        disposed_on: DateTimeColumn({ label: 'Disposed on' }),
        retention_extended_until: DateTimeColumn({ label: 'Retention extended until' }),
    },
    index: [
        {
            name: 'idx_found_wa_message_id',
            unique: true,
            element: 'wa_message_id',
        },
    ],
})

