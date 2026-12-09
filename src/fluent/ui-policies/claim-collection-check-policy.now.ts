import '@servicenow/sdk/global'
import { UiPolicy } from '@servicenow/sdk/core'

/**
 * Physical verification at collection. The check fields appear once a claim is Approved,
 * and become mandatory when the desk sets it to Completed. Server rule: claim-validation.ts.
 */
export const ClaimCollectionCheckVisible = UiPolicy({
    $id: Now.ID['uip_claim_collection_visible'],
    table: 'x_2334487_lost_and_claim',
    shortDescription: 'Show the collection check once a Claim is Approved or Completed',
    conditions: 'verification_stateINapproved,completed',
    onLoad: true,
    reverseIfFalse: true,
    order: 100,
    actions: [
        { field: 'id_checked', visible: true, mandatory: 'ignore', readOnly: 'ignore' },
        { field: 'id_type', visible: true, mandatory: 'ignore', readOnly: 'ignore' },
        { field: 'item_confirmed', visible: true, mandatory: 'ignore', readOnly: 'ignore' },
    ],
})

export const ClaimCollectionCheckRequired = UiPolicy({
    $id: Now.ID['uip_claim_collection_required'],
    table: 'x_2334487_lost_and_claim',
    shortDescription: 'Require the ID shown when completing a Claim',
    conditions: 'verification_state=completed',
    onLoad: true,
    reverseIfFalse: true,
    order: 200,
    actions: [
        { field: 'id_type', visible: 'ignore', mandatory: true, readOnly: 'ignore' },
    ],
})
