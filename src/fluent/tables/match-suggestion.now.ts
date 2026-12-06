import '@servicenow/sdk/global'
import { Table, ReferenceColumn, IntegerColumn, ChoiceColumn, MultiLineTextColumn, DateTimeColumn, StringColumn } from '@servicenow/sdk/core'

export const x_2334487_lost_and_match = Table({
    name: 'x_2334487_lost_and_match',
    label: 'Match Suggestion',
    isExtensible: false,
    audit: true,
    allowWebServiceAccess: true,
    accessibleFrom: 'public',
    actions: { read: true, create: false, update: false, delete: false },
    schema: {
        lost_item: ReferenceColumn({
            label: 'Lost item',
            referenceTable: 'x_2334487_lost_and_lost_item',
            mandatory: true,
        }),
        found_item: ReferenceColumn({
            label: 'Found item',
            referenceTable: 'x_2334487_lost_and_found_item',
            mandatory: true,
        }),
        confidence_score: IntegerColumn({
            label: 'Confidence score',
            min: 0,
            max: 100,
        }),
        band: ChoiceColumn({
            label: 'Band',
            choices: {
                high: { label: 'High', value: 'high' },
                medium: { label: 'Medium', value: 'medium' },
                low: { label: 'Low', value: 'low' },
            },
            dropdown: 'dropdown_with_none',
        }),
        score_breakdown: MultiLineTextColumn({
            label: 'Score breakdown',
            maxLength: 4000,
        }),
        scoring_method: ChoiceColumn({
            label: 'Scoring method',
            default: 'rules',
            choices: {
                rules: { label: 'Rule-based', value: 'rules' },
                rules_ai: { label: 'Rule-based + AI', value: 'rules_ai' },
            },
            dropdown: 'dropdown_with_none',
        }),
        rule_score: IntegerColumn({
            label: 'Rule-based score',
            min: 0,
            max: 100,
        }),
        ai_score: IntegerColumn({
            label: 'AI similarity',
            min: 0,
            max: 100,
        }),
        ai_reason: StringColumn({
            label: 'AI reasoning',
            maxLength: 300,
        }),
        status: ChoiceColumn({
            label: 'Status',
            default: 'suggested',
            choices: {
                suggested: { label: 'Suggested', value: 'suggested' },
                accepted: { label: 'Accepted', value: 'accepted' },
                rejected: { label: 'Rejected', value: 'rejected' },
                superseded: { label: 'Superseded', value: 'superseded' },
            },
            dropdown: 'dropdown_with_none',
        }),
        reviewed_by: ReferenceColumn({
            label: 'Reviewed by',
            referenceTable: 'sys_user',
        }),
        reviewed_on: DateTimeColumn({
            label: 'Reviewed on',
        }),
    },
    index: [
        {
            name: 'idx_match_lost_found',
            unique: true,
            element: ['lost_item', 'found_item'],
        },
    ],
})

