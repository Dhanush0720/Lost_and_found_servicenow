import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { guardRegistrationDecision, onRegistrationDecision } from '../../server/business-rules/registration'

export const RegistrationDecisionGuard = BusinessRule({
    $id: Now.ID['br_registration_guard'],
    name: 'Registration Decision Guard',
    table: 'x_2334487_lost_and_registration',
    when: 'before',
    action: ['update'],
    order: 50,
    description: 'Only pending registrations can be approved or rejected, by the right role; stamps the reviewer',
    script: guardRegistrationDecision,
})

export const RegistrationDecisionApply = BusinessRule({
    $id: Now.ID['br_registration_apply'],
    name: 'Registration Decision Apply',
    table: 'x_2334487_lost_and_registration',
    when: 'after',
    action: ['update'],
    order: 100,
    filterCondition: 'stateVALCHANGES',
    description: 'Approved: activate the account, add to the Students or Desk Staff group and link WhatsApp reports. Rejected: keep inactive.',
    script: onRegistrationDecision,
})
