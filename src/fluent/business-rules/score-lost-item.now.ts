import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { scoreLostItemOnInsert, rescoreLostItemOnUpdate } from '../../server/business-rules/score-lost-item'

export const ScoreLostItemOnInsert = BusinessRule({
    $id: Now.ID['br_score_lost_item'],
    name: 'Score Lost Item Against Found Items',
    table: 'x_2334487_lost_and_lost_item',
    when: 'after',
    action: ['insert'],
    order: 200,
    description: 'After a Lost Item is created, score it against all Stored Found Items of the same category',
    script: scoreLostItemOnInsert,
})

export const RescoreLostItemOnUpdate = BusinessRule({
    $id: Now.ID['br_rescore_lost_item'],
    name: 'Rescore Lost Item On Attribute Update',
    table: 'x_2334487_lost_and_lost_item',
    when: 'after',
    action: ['update'],
    order: 210,
    filterCondition: 'categoryVALCHANGES^ORbrandVALCHANGES^ORcolourVALCHANGES^ORlast_seen_locationVALCHANGES^ORlast_seen_dateVALCHANGES^ORai_photo_descriptionVALCHANGES',
    description: 'Re-score Open Lost Item against Stored Found Items when category, brand, colour, location, date or the AI photo description changes',
    script: rescoreLostItemOnUpdate,
})
