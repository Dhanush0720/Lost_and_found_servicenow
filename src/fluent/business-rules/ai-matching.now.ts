import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { aiRerankLostItem, aiRerankFoundItem } from '../../server/business-rules/ai-matcher'

export const AiRerankLostItemInsert = BusinessRule({
    $id: Now.ID['br_ai_rerank_lost_insert'],
    name: 'AI Match Rerank - Lost Item Insert',
    table: 'x_2334487_lost_and_lost_item',
    when: 'async',
    action: ['insert'],
    order: 400,
    filterCondition: 'state=open',
    description: 'After commit, ask the AI to re-rank found-item candidates and blend its score into match suggestions (no-op when AI is disabled)',
    script: aiRerankLostItem,
})

export const AiRerankLostItemUpdate = BusinessRule({
    $id: Now.ID['br_ai_rerank_lost_update'],
    name: 'AI Match Rerank - Lost Item Update',
    table: 'x_2334487_lost_and_lost_item',
    when: 'async',
    action: ['update'],
    order: 400,
    filterCondition: 'state=open^categoryVALCHANGES^ORbrandVALCHANGES^ORcolourVALCHANGES^ORlast_seen_locationVALCHANGES^ORlast_seen_dateVALCHANGES^ORdescriptionVALCHANGES',
    description: 'Re-run AI re-ranking when matching attributes of an Open lost item change',
    script: aiRerankLostItem,
})

export const AiRerankFoundItemInsert = BusinessRule({
    $id: Now.ID['br_ai_rerank_found_insert'],
    name: 'AI Match Rerank - Found Item Insert',
    table: 'x_2334487_lost_and_found_item',
    when: 'async',
    action: ['insert'],
    order: 400,
    filterCondition: 'stateINstored,pending_dropoff',
    description: 'After commit, ask the AI to re-rank open lost-item candidates and blend its score into match suggestions (no-op when AI is disabled)',
    script: aiRerankFoundItem,
})

export const AiRerankFoundItemUpdate = BusinessRule({
    $id: Now.ID['br_ai_rerank_found_update'],
    name: 'AI Match Rerank - Found Item Update',
    table: 'x_2334487_lost_and_found_item',
    when: 'async',
    action: ['update'],
    order: 400,
    filterCondition: 'stateINstored,pending_dropoff^categoryVALCHANGES^ORbrandVALCHANGES^ORcolourVALCHANGES^ORfound_locationVALCHANGES^ORfound_dateVALCHANGES^ORdescriptionVALCHANGES',
    description: 'Re-run AI re-ranking when matching attributes of a stored or awaiting-drop-off found item change',
    script: aiRerankFoundItem,
})
