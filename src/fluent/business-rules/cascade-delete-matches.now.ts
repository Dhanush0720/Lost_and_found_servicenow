import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { onLostItemDeleted, onFoundItemDeleted } from '../../server/business-rules/cascade-delete-matches'

export const CascadeDeleteLostMatches = BusinessRule({
    $id: Now.ID['br_cascade_delete_lost_matches'],
    name: 'Cascade Delete Matches on Lost Item Delete',
    table: 'x_2334487_lost_and_lost_item',
    when: 'before',
    action: ['delete'],
    order: 10,
    description: 'Delete match suggestions tied to a Lost Item before deleting the record so no orphan match rows remain',
    script: onLostItemDeleted,
})

export const CascadeDeleteFoundMatches = BusinessRule({
    $id: Now.ID['br_cascade_delete_found_matches'],
    name: 'Cascade Delete Matches on Found Item Delete',
    table: 'x_2334487_lost_and_found_item',
    when: 'before',
    action: ['delete'],
    order: 10,
    description: 'Delete match suggestions tied to a Found Item before deleting the record so no orphan match rows remain',
    script: onFoundItemDeleted,
})
