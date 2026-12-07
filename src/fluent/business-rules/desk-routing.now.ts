import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { routeToDeskGroup } from '../../server/business-rules/desk-routing'

export const RouteFoundItemToDesk = BusinessRule({
    $id: Now.ID['br_route_found_item_desk'],
    name: 'Route Found Item to Desk Staff',
    table: 'x_2334487_lost_and_found_item',
    when: 'before',
    action: ['insert'],
    order: 20,
    description: 'Sets Assignment group to Lost & Found - Desk Staff on new found items, so they appear in group queues',
    script: routeToDeskGroup,
})

export const RouteClaimToDesk = BusinessRule({
    $id: Now.ID['br_route_claim_desk'],
    name: 'Route Claim to Desk Staff',
    table: 'x_2334487_lost_and_claim',
    when: 'before',
    action: ['insert'],
    order: 20,
    description: 'Sets Assignment group to Lost & Found - Desk Staff on new claims, so they appear in group queues',
    script: routeToDeskGroup,
})
