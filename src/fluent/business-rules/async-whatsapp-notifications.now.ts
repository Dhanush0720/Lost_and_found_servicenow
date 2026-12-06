import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import {
    sendAsyncMatchWhatsAppAlert,
    sendAsyncClaimWhatsAppNotification,
} from '../../server/business-rules/async-whatsapp-notifications'

export const AsyncWhatsAppMatchAlert = BusinessRule({
    $id: Now.ID['br_async_wa_match_alert'],
    name: 'Async WhatsApp High Match Alert',
    table: 'x_2334487_lost_and_match',
    when: 'async',
    action: ['insert', 'update'],
    order: 300,
    filterCondition: 'bandCHANGESTOhigh^status=suggested',
    description: 'Send WhatsApp notification asynchronously after commit when a match becomes high-confidence (once, not on every rescore)',
    script: sendAsyncMatchWhatsAppAlert,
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
