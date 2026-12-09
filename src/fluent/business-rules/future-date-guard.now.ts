import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { guardLostItemDate, guardFoundItemDate } from '../../server/business-rules/future-date-guard'

export const LostItemFutureDateGuard = BusinessRule({
    $id: Now.ID['br_lost_item_future_date'],
    name: 'Lost Item - Block future last-seen time',
    table: 'x_2334487_lost_and_lost_item',
    when: 'before',
    action: ['insert', 'update'],
    order: 50,
    filterCondition: 'last_seen_dateVALCHANGES',
    description: 'Stops a lost report with a last-seen time in the future (forms); automatic channels get the time set to now.',
    script: guardLostItemDate,
})

export const FoundItemFutureDateGuard = BusinessRule({
    $id: Now.ID['br_found_item_future_date'],
    name: 'Found Item - Block future found time',
    table: 'x_2334487_lost_and_found_item',
    when: 'before',
    action: ['insert', 'update'],
    order: 50,
    filterCondition: 'found_dateVALCHANGES',
    description: 'Stops a found item with a found time in the future (forms); automatic channels get the time set to now.',
    script: guardFoundItemDate,
})
