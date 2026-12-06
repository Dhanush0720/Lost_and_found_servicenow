import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { guardFoundLifecycle, onFoundLifecycleChange } from '../../server/business-rules/found-item-lifecycle'

export const FoundItemLifecycleGuard = BusinessRule({
    $id: Now.ID['br_found_lifecycle_guard'],
    name: 'Found Item Retention Lifecycle Guard',
    table: 'x_2334487_lost_and_found_item',
    when: 'before',
    action: ['update'],
    order: 60,
    filterCondition: 'stateVALCHANGES',
    description: 'Retention rules: disposal review only for unclaimed stored items, disposal only after review, disposed is final',
    script: guardFoundLifecycle,
})

export const FoundItemLifecycleAudit = BusinessRule({
    $id: Now.ID['br_found_lifecycle_audit'],
    name: 'Found Item Retention Custody Trail',
    table: 'x_2334487_lost_and_found_item',
    when: 'after',
    action: ['update'],
    order: 220,
    filterCondition: 'stateVALCHANGES',
    description: 'Writes custody entries for disposal review, disposal and retention extension; disposed items leave matching',
    script: onFoundLifecycleChange,
})
