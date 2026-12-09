import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

// Reference qualifier helper for the "Claim a found item" catalog item. The code is self-contained
// (no module require inside the qualifier) and tests/workflow.test.ts runs this same file.
export const ClaimQualifier = ScriptInclude({
    $id: Now.ID['si_claim_qualifier'],
    name: 'ClaimQualifier',
    description: 'Lists the current user’s matched lost reports that have no Submitted or Approved claim.',
    // The catalog evaluates reference qualifiers outside the app scope, so package_private is refused
    // ("Illegal access to package_private script include"). It only returns the caller's own report ids.
    accessibleFrom: 'public',
    callerAccess: 'tracking',
    sandboxCallable: true,
    script: Now.include('../../server/script-includes/ClaimQualifier.server.js'),
})
