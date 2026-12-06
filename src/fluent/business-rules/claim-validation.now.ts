import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { validateClaimBeforeSave } from '../../server/business-rules/claim-validation'

export const ClaimValidationGuard = BusinessRule({
    $id: Now.ID['br_claim_validation'],
    name: 'Claim Validation and Integrity Guard',
    table: 'x_2334487_lost_and_claim',
    when: 'before',
    action: ['insert', 'update'],
    order: 50,
    description: 'Require accepted match or desk override, single open/approved claim per found item, valid transitions, claimant=current user, and forbid self-approval',
    script: validateClaimBeforeSave,
})
