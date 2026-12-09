import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { onMatchBecameHigh } from '../../server/business-rules/match-high-event'

// $id kept from the earlier WhatsApp version so the instance updates the same rule instead of adding a second one
export const MatchHighEvent = BusinessRule({
    $id: Now.ID['br_async_wa_match_alert'],
    name: 'High Match Alert (event)',
    table: 'x_2334487_lost_and_match',
    when: 'async',
    action: ['insert', 'update'],
    order: 300,
    filterCondition: 'bandCHANGESTOhigh^status=suggested',
    description: 'Once a suggestion becomes high confidence, fire x_2334487_lost_and.match.high, which drives the reporter and desk emails',
    script: onMatchBecameHigh,
})
