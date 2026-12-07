import '@servicenow/sdk/global'
import { DataPolicy } from '@servicenow/sdk/core'

// Server-side twins of the two UI policies, so the same rules hold for imports, REST and list edits.
// The UI policies keep doing the form work (they also show/hide), hence useAsUiPolicyOnClient: false.

export const ClaimApprovedNeedsApprover = DataPolicy({
    $id: Now.ID['dp_claim_approver'],
    table: 'x_2334487_lost_and_claim',
    shortDescription: 'Approved and completed claims must name an approver',
    description: 'Mirrors the UI policy "Show and require Approver when Claim is Approved" for every interface.',
    conditions: 'verification_stateINapproved,completed',
    useAsUiPolicyOnClient: false,
    rules: {
        approver: { $id: Now.ID['dp_claim_approver_rule'], mandatory: true },
    },
})

export const ReturnedItemStorageLocked = DataPolicy({
    $id: Now.ID['dp_found_returned_storage'],
    table: 'x_2334487_lost_and_found_item',
    shortDescription: 'Storage location is locked once a found item is returned',
    description: 'Mirrors the UI policy "Make Storage location read-only when Found Item is Returned" for every interface.',
    conditions: 'state=returned',
    useAsUiPolicyOnClient: false,
    rules: {
        storage_location: { $id: Now.ID['dp_found_returned_storage_rule'], readOnly: true },
    },
})
