import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { processFoundItemOnInsert, rescoreFoundItemOnUpdate, onFoundItemDeskIntake } from '../../server/business-rules/process-found-item'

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
    filterCondition: 'categoryVALCHANGES^ORbrandVALCHANGES^ORcolourVALCHANGES^ORfound_locationVALCHANGES^ORfound_dateVALCHANGES^ORai_photo_descriptionVALCHANGES',
    description: 'Re-score Stored Found Item against Open Lost Items when category, brand, colour, location, date or the AI photo description changes',
    script: rescoreFoundItemOnUpdate,
})

export const FoundItemDeskIntake = BusinessRule({
    $id: Now.ID['br_found_item_desk_intake'],
    name: 'Found Item Desk Intake Custody',
    table: 'x_2334487_lost_and_found_item',
    when: 'after',
    action: ['update'],
    order: 190,
    filterCondition: 'stateCHANGESTOstored',
    description: 'When the desk confirms a finder-reported item (Awaiting drop-off -> Stored), write Received/Stored custody entries with the desk user',
    script: onFoundItemDeskIntake,
})
