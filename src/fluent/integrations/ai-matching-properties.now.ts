import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

/**
 * AI-assisted matching (LF-09). Any OpenAI-compatible chat-completions endpoint works.
 * Default: Google Gemini API free tier (key from https://aistudio.google.com/apikey).
 * Alternative free option: Groq, endpoint https://api.groq.com/openai/v1/chat/completions.
 */
export const propAiEnabled = Property({
    $id: Now.ID['prop_ai_enabled'],
    name: 'x_2334487_lost_and.ai.enabled',
    type: 'boolean',
    value: false,
    description: 'Enable AI-assisted match scoring. When off, or when the AI call fails, rule-based scores are used.',
})

export const propAiEndpoint = Property({
    $id: Now.ID['prop_ai_endpoint'],
    name: 'x_2334487_lost_and.ai.endpoint',
    type: 'string',
    value: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    description: 'OpenAI-compatible chat completions URL (default: Gemini API)',
})

export const propAiModel = Property({
    $id: Now.ID['prop_ai_model'],
    name: 'x_2334487_lost_and.ai.model',
    type: 'string',
    value: 'gemini-flash-latest',
    description: 'Model name for the endpoint. Pick a free-tier model listed in Google AI Studio.',
})

export const propAiApiKey = Property({
    $id: Now.ID['prop_ai_api_key'],
    name: 'x_2334487_lost_and.ai.api_key',
    type: 'string',
    value: '',
    description: 'API key for the AI endpoint (set on the instance only; never commit it)',
    isPrivate: true,
})

export const propAiWeight = Property({
    $id: Now.ID['prop_ai_weight'],
    name: 'x_2334487_lost_and.ai.weight',
    type: 'integer',
    value: 40,
    description: 'Share of the final score (0-100) given to the AI similarity; the rest comes from the rule-based score',
})

export const propAiMaxCandidates = Property({
    $id: Now.ID['prop_ai_max_candidates'],
    name: 'x_2334487_lost_and.ai.max_candidates',
    type: 'integer',
    value: 8,
    description: 'Maximum same-category candidates sent to the AI per new or changed item (one API call per item)',
})

export const propAiMinRuleScore = Property({
    $id: Now.ID['prop_ai_min_rule_score'],
    name: 'x_2334487_lost_and.ai.min_rule_score',
    type: 'integer',
    value: 15,
    description: 'Candidates below this rule-based score are not sent to the AI',
})

export const propAiUsePhotos = Property({
    $id: Now.ID['prop_ai_use_photos'],
    name: 'x_2334487_lost_and.ai.use_photos',
    type: 'boolean',
    value: true,
    description: 'Send the new item photo (max 1.5 MB) with the AI request. Never sent for ID cards or wallets.',
})
