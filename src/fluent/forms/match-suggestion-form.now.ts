import { Form, default_view } from '@servicenow/sdk/core'

Form({
    table: 'x_2334487_lost_and_match',
    view: default_view,
    sections: [
        {
            caption: 'Match Details',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'lost_item', type: 'table_field' },
                        { field: 'confidence_score', type: 'table_field' },
                        { field: 'status', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'found_item', type: 'table_field' },
                        { field: 'band', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'scoring_method', type: 'table_field' },
                        { field: 'rule_score', type: 'table_field' },
                        { field: 'ai_score', type: 'table_field' },
                        { field: 'ai_reason', type: 'table_field' },
                        { field: 'score_breakdown', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            // What AI Lens saw in each item's photo, side by side (desk roles only, via the field ACLs)
            caption: 'Photo comparison',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'lost_item.ai_photo_status', type: 'table_field' },
                        { field: 'lost_item.ai_photo_description', type: 'table_field' },
                        { field: 'lost_item.ai_photo_tags', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'found_item.ai_photo_status', type: 'table_field' },
                        { field: 'found_item.ai_photo_description', type: 'table_field' },
                        { field: 'found_item.ai_photo_tags', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
