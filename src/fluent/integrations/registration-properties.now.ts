import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

export const propRegAllowedDomains = Property({
    $id: Now.ID['prop_reg_allowed_domains'],
    name: 'x_2334487_lost_and.registration.allowed_domains',
    type: 'string',
    value: '',
    description: 'Comma-separated email domains allowed to self-register (e.g. ramachandra.edu.in). Empty allows any domain.',
})

export const propRegCountryCode = Property({
    $id: Now.ID['prop_reg_country_code'],
    name: 'x_2334487_lost_and.registration.default_country_code',
    type: 'string',
    value: '91',
    description: 'Country code added to 10-digit mobile numbers at registration',
})

export const propRegMaxPerHour = Property({
    $id: Now.ID['prop_reg_max_per_hour'],
    name: 'x_2334487_lost_and.registration.max_per_hour',
    type: 'integer',
    value: 30,
    description: 'Maximum new registration requests per hour across the portal (flood protection)',
})

export const propRetentionExtension = Property({
    $id: Now.ID['prop_retention_extension_days'],
    name: 'x_2334487_lost_and.retention.extension_days',
    type: 'integer',
    value: 30,
    description: 'Days added to retention when a disposal request is rejected',
})

export const propReviewTargetHours = Property({
    $id: Now.ID['prop_review_target_hours'],
    name: 'x_2334487_lost_and.review.target_hours',
    type: 'integer',
    value: 4,
    description: 'Target hours for the desk to review a High match or a submitted claim (shown as overdue in the Desk console)',
})
