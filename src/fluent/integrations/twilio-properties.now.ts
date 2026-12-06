import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

/**
 * Twilio Account SID
 */
export const propTwilioAccountSid = Property({
    $id: Now.ID['prop_twilio_account_sid'],
    name: 'x_2334487_lost_and.twilio.account_sid',
    type: 'string',
    value: '',
    description: 'Twilio Account SID for WhatsApp messaging',
})

/**
 * Twilio Auth Token
 */
export const propTwilioAuthToken = Property({
    $id: Now.ID['prop_twilio_auth_token'],
    name: 'x_2334487_lost_and.twilio.auth_token',
    type: 'string',
    value: '',
    description: 'Twilio Auth Token for WhatsApp messaging',
    isPrivate: true,
})

/**
 * Twilio WhatsApp From Number
 */
export const propTwilioFromNumber = Property({
    $id: Now.ID['prop_twilio_from_number'],
    name: 'x_2334487_lost_and.twilio.from_number',
    type: 'string',
    value: '',
    description: 'Twilio WhatsApp sender phone number with whatsapp: prefix (set in instance sys_properties)',
})

/**
 * Twilio Integration Enabled Flag
 */
export const propTwilioEnabled = Property({
    $id: Now.ID['prop_twilio_enabled'],
    name: 'x_2334487_lost_and.twilio.enabled',
    type: 'boolean',
    value: false,
    description: 'Enable or disable automated Twilio WhatsApp notifications',
})

/**
 * Active WhatsApp Provider: 'openwa' or 'twilio'
 */
export const propWhatsAppProvider = Property({
    $id: Now.ID['prop_whatsapp_provider'],
    name: 'x_2334487_lost_and.whatsapp.provider',
    type: 'string',
    value: 'openwa',
    description: 'Active WhatsApp notification provider: openwa (free open-source) or twilio',
})

/**
 * Open-WA REST API URL (e.g. ngrok URL or self-hosted endpoint)
 */
export const propOpenWaApiUrl = Property({
    $id: Now.ID['prop_openwa_api_url'],
    name: 'x_2334487_lost_and.openwa.api_url',
    type: 'string',
    value: '',
    description: 'Open-WA REST API base URL (configured in instance sys_properties)',
})

/**
 * Open-WA API Key (optional)
 */
export const propOpenWaApiKey = Property({
    $id: Now.ID['prop_openwa_api_key'],
    name: 'x_2334487_lost_and.openwa.api_key',
    type: 'string',
    value: '',
    description: 'Optional API Key configured on Open-WA',
    isPrivate: true,
})

/**
 * Open-WA Session ID (configured per environment)
 */
export const propOpenWaSessionId = Property({
    $id: Now.ID['prop_openwa_session_id'],
    name: 'x_2334487_lost_and.openwa.session_id',
    type: 'string',
    value: '',
    description: 'Open-WA Gateway session UUID (configured in instance sys_properties)',
    isPrivate: true,
})

/**
 * Open-WA Integration Enabled Flag
 */
export const propOpenWaEnabled = Property({
    $id: Now.ID['prop_openwa_enabled'],
    name: 'x_2334487_lost_and.openwa.enabled',
    type: 'boolean',
    value: true,
    description: 'Enable or disable automated Open-WA WhatsApp notifications',
})

/**
 * Inbound Webhook Shared Secret Header (X-Webhook-Secret)
 */
export const propWebhookSecret = Property({
    $id: Now.ID['prop_whatsapp_webhook_secret'],
    name: 'x_2334487_lost_and.whatsapp.webhook_secret',
    type: 'string',
    value: '',
    description: 'Shared secret required in X-Webhook-Secret header for inbound WhatsApp webhook calls',
    isPrivate: true,
})

/**
 * Campus Desk WhatsApp Phone Number for Click-to-Chat
 */
export const propDeskPhoneNumber = Property({
    $id: Now.ID['prop_desk_phone_number'],
    name: 'x_2334487_lost_and.desk_phone_number',
    type: 'string',
    value: '',
    description: 'Campus Lost and Found Desk WhatsApp Phone Number (international digits only, configured in instance sys_properties)',
})

/**
 * Narrow retention-job exception for Custody Log purge/cleanup (default false)
 */
export const propRetentionPurgeEnabled = Property({
    $id: Now.ID['prop_retention_purge_enabled'],
    name: 'x_2334487_lost_and.retention.purge_enabled',
    type: 'boolean',
    value: false,
    description: 'Narrow exception allowing non-interactive retention jobs to delete expired Custody Log rows (defaults to false)',
})
