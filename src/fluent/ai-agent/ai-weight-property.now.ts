import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

/** How much of a match's final score comes from the AI Agent's verdict. The rest is the rule-based score. */
export const propAiWeight = Property({
    $id: Now.ID['prop_ai_weight'],
    name: 'x_2334487_lost_and.ai.weight',
    type: 'integer',
    value: 40,
    description: 'Share of the final match score (0-100) given to the Lost and Found Matching Agent\'s score; the rest comes from the rule-based score',
})
