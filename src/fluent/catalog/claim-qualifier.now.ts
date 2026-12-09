import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

// Reference qualifier helper for the "Claim a found item" catalog item. The logic lives in the
// claimableReportsQuery module function (src/server/catalog/record-producers.ts), which is unit tested.
export const ClaimQualifier = ScriptInclude({
    $id: Now.ID['si_claim_qualifier'],
    name: 'ClaimQualifier',
    description: 'Lists the current user’s matched lost reports that have no Submitted or Approved claim.',
    accessibleFrom: 'package_private',
    sandboxCallable: true,
    script: `var ClaimQualifier = Class.create();
ClaimQualifier.prototype = {
    initialize: function () {},
    claimableReports: function () {
        return require('x_2334487_lost_and/lost-and-found-with-ai-matching/0.0.1/src/server/catalog/record-producers.ts').claimableReportsQuery();
    },
    type: 'ClaimQualifier'
};`,
})
