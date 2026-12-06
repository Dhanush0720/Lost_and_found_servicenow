import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { processFoundItemOnInsert, rescoreFoundItemOnUpdate } from '../../server/business-rules/process-found-item'

export const ProcessFoundItemOnInsert = BusinessRule({
    $id: Now.ID['br_process_found_item'],
    name: 'Process Found Item On Insert',
    table: 'x_2334487_lost_and_found_item',
    when: 'after',
    action: ['insert'],
    order: 200,
    description: 'After a Found Item is created, add custody log entries and score against Open Lost Items',
    script: processFoundItemOnInsert,
})

export const RescoreFoundItemOnUpdate = BusinessRule({
    $id: Now.ID['br_rescore_found_item'],
    name: 'Rescore Found Item On Attribute Update',
    table: 'x_2334487_lost_and_found_item',
    when: 'after',
    action: ['update'],
    order: 210,
    filterCondition: 'categoryVALCHANGES^ORbrandVALCHANGES^ORcolourVALCHANGES^ORfound_locationVALCHANGES^ORfound_dateVALCHANGES',
    description: 'Re-score Stored Found Item against Open Lost Items when category, brand, colour, location, or date changes',
    script: rescoreFoundItemOnUpdate,
})
