import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { onMatchBecameHigh, sendAsyncClaimWhatsAppNotification } from '../../server/business-rules/async-whatsapp-notifications'

export const AsyncWhatsAppMatchAlert = BusinessRule({
    $id: Now.ID['br_async_wa_match_alert'],
    name: 'High Match Alert (event and WhatsApp)',
    table: 'x_2334487_lost_and_match',
    when: 'async',
    action: ['insert', 'update'],
    order: 300,
    filterCondition: 'bandCHANGESTOhigh^status=suggested',
    description: 'Once a suggestion becomes high confidence: fire x_2334487_lost_and.match.high (drives the emails) and send the WhatsApp alert',
    script: onMatchBecameHigh,
})

export const AsyncWhatsAppClaimNotification = BusinessRule({
    $id: Now.ID['br_async_wa_claim_notify'],
    name: 'Async WhatsApp Claim State Notification',
    table: 'x_2334487_lost_and_claim',
    when: 'async',
    action: ['update'],
    order: 300,
    filterCondition: 'verification_stateVALCHANGES',
    description: 'Send WhatsApp notification asynchronously after commit when Claim verification_state transitions',
    script: sendAsyncClaimWhatsAppNotification,
})
