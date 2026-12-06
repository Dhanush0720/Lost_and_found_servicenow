import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { guardMatchTransition, onMatchUnaccepted } from '../../server/business-rules/match-transition-guard'

export const MatchTransitionGuard = BusinessRule({
    $id: Now.ID['br_match_transition_guard'],
    name: 'Match Status Transition Guard',
    table: 'x_2334487_lost_and_match',
    when: 'before',
    action: ['insert', 'update'],
    order: 40,
    description: 'Validate match status values and transitions; accept only when Lost is Open, Found is Stored and neither item has another accepted match',
    script: guardMatchTransition,
})

export const MatchUnacceptedReset = BusinessRule({
    $id: Now.ID['br_match_unaccepted_reset'],
    name: 'Reset Items When Match Is Un-accepted',
    table: 'x_2334487_lost_and_match',
    when: 'after',
    action: ['update'],
    order: 200,
    filterCondition: 'statusCHANGESFROMaccepted',
    description: 'When an accepted match is undone or rejected, return still-Matched items to Open / Stored',
    script: onMatchUnaccepted,
})
