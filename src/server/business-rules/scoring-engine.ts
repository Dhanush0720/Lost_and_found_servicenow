import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'

export var MATCH_THRESHOLD = 30

var STOP_WORDS: Record<string, boolean> = {}
;('the and with for from has have had was were are this that its it his her their our your my mine lost found near inside outside left one some any very also just item thing please has not but all can been into out off our'
    .split(' ')).forEach(function (w) { STOP_WORDS[w] = true })

// Common campus synonyms mapped to one canonical token (LF-10)
var SYNONYMS: Record<string, string> = {
    mobile: 'phone', cellphone: 'phone', smartphone: 'phone', iphone: 'phone', handset: 'phone',
    specs: 'glasses', spectacles: 'glasses', eyeglasses: 'glasses', sunglasses: 'glasses',
    earbuds: 'earphone', earbud: 'earphone', airpods: 'earphone', headphones: 'earphone', headset: 'earphone', earpods: 'earphone',
    notebook: 'book', textbook: 'book', diary: 'book',
    purse: 'wallet', billfold: 'wallet',
    backpack: 'bag', rucksack: 'bag', satchel: 'bag', pouch: 'bag',
    identity: 'idcard', idcard: 'idcard', lanyard: 'idcard',
    charger: 'charger', adapter: 'charger', adaptor: 'charger',
    bottle: 'bottle', flask: 'bottle', sipper: 'bottle',
    notebookpc: 'laptop', macbook: 'laptop',
}

// Colour families: same family scores partial credit instead of a contradiction
var COLOUR_FAMILY: Record<string, string> = {
    black: 'black', charcoal: 'black', jet: 'black', ebony: 'black',
    grey: 'grey', gray: 'grey', silver: 'grey', ash: 'grey', graphite: 'grey', 'space grey': 'grey', 'space gray': 'grey',
    white: 'white', cream: 'white', ivory: 'white', 'off white': 'white', offwhite: 'white',
    blue: 'blue', navy: 'blue', 'navy blue': 'blue', 'sky blue': 'blue', 'light blue': 'blue', 'dark blue': 'blue', teal: 'blue', cyan: 'blue', turquoise: 'blue',
    red: 'red', maroon: 'red', crimson: 'red', burgundy: 'red', wine: 'red',
    pink: 'pink', rose: 'pink', magenta: 'pink',
    green: 'green', olive: 'green', lime: 'green', mint: 'green', 'dark green': 'green',
    yellow: 'yellow', gold: 'yellow', golden: 'yellow', mustard: 'yellow',
    orange: 'orange', peach: 'orange',
    brown: 'brown', tan: 'brown', beige: 'brown', khaki: 'brown', coffee: 'brown',
    purple: 'purple', violet: 'purple', lavender: 'purple',
}

function normalizeWord(w: string): string {
    if (SYNONYMS[w]) return SYNONYMS[w]
    // light stemming: keys -> key, glasses stays (synonym target), boxes -> box
    if (w.length > 4 && /(ches|shes|xes)$/.test(w)) w = w.slice(0, -2)
    else if (w.length > 3 && /[^s]s$/.test(w)) w = w.slice(0, -1)
    return SYNONYMS[w] || w
}

export function tokenizeCleanText(rawText: string): string[] {
    var cleaned = String(rawText || '')
        .replace(/\[WA_(?:ID|PHONE):[^\]]*\]/g, ' ')
        .replace(/^.*(?:Received|Reported) via WhatsApp.*$/gim, ' ')
        .replace(/3-Click Quick Hand-In|Drop Desk:|Finder Note:|Full Message:/gi, ' ')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
    var parts = cleaned.split(/\s+/)
    var seen: Record<string, boolean> = {}
    var tokens: string[] = []
    for (var i = 0; i < parts.length; i++) {
        var w = parts[i]
        if (w.length <= 2 || STOP_WORDS[w] || /^\d+$/.test(w)) continue
        w = normalizeWord(w)
        if (!seen[w]) {
            seen[w] = true
            tokens.push(w)
        }
    }
    return tokens
}

export function normalizeColour(raw: string): { exact: string; family: string } {
    var c = String(raw || '').toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim()
    if (!c) return { exact: '', family: '' }
    if (COLOUR_FAMILY[c]) return { exact: c, family: COLOUR_FAMILY[c] }
    var words = c.split(' ')
    for (var i = words.length - 1; i >= 0; i--) {
        if (COLOUR_FAMILY[words[i]]) return { exact: c, family: COLOUR_FAMILY[words[i]] }
    }
    return { exact: c, family: c }
}

function normalizeBrand(raw: string): string {
    return String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '')
}

var MIN_DENOMINATOR = 60
export var PHOTO_POINTS = 15

/** AI photo description + tags of an item, or '' when AI Lens has not described a usable photo. */
function photoText(gr: GlideRecord): string {
    if (String(gr.getValue('ai_photo_status') || '') !== 'done') return ''
    return (gr.getValue('ai_photo_description') || '') + ' ' + (gr.getValue('ai_photo_tags') || '')
}

/** Photo points 0-15 (Dice overlap of the two AI photo descriptions), or -1 when either side has none. */
export function photoPoints(lost: GlideRecord, found: GlideRecord): number {
    var lostTokens = tokenizeCleanText(photoText(lost))
    var foundTokens = tokenizeCleanText(photoText(found))
    if (lostTokens.length === 0 || foundTokens.length === 0) return -1
    var lookup: Record<string, boolean> = {}
    for (var j = 0; j < foundTokens.length; j++) lookup[foundTokens[j]] = true
    var overlap = 0
    for (var i = 0; i < lostTokens.length; i++) if (lookup[lostTokens[i]]) overlap++
    var dice = (2 * overlap) / (lostTokens.length + foundTokens.length)
    // AI descriptions are long and worded differently each time; 50% overlap already earns full points
    return Math.min(PHOTO_POINTS, Math.round((dice / 0.5) * PHOTO_POINTS))
}

/**
 * Scoring engine (LF-10): compares a lost item against a found item.
 * Max points: description 30, category 20, brand 15, colour 15, location 10, date 10.
 * - Attributes missing on either side are left out of the denominator (no bonus, no penalty);
 *   the score is earned / available x 100, with a minimum denominator of 60 so sparse reports cannot reach High.
 * - Contradictions (both brands given and different; both colours given and in different families) cost -15.
 *   A brand contradiction caps the score in the Low band, a colour contradiction below High.
 * - High also requires brand or colour to be compared on both sides.
 * - Date is directional: a found date more than 1 hour before the last-seen time scores 0 and is flagged.
 * - Description uses title + description with stop-words removed, light stemming and a synonym map (Dice overlap).
 * - Photo (15) compares the AI Lens photo descriptions and tags when both sides have one (ai_photo_status = done).
 *   AI can misread a photo, so it only ever adds: the score is the higher of the scores with and without it,
 *   it never counts as a contradiction, and it does not satisfy the brand-or-colour rule for High.
 */
export function computeMatchScore(lost: GlideRecord, found: GlideRecord): { score: number; breakdown: Record<string, number> } {
    var breakdown: Record<string, number> = {}
    var earned = 0
    var available = 0
    var contradiction = false

    // --- Category (20) ---
    var lostCat = lost.getValue('category') || ''
    var foundCat = found.getValue('category') || ''
    available += 20
    breakdown['category'] = lostCat && foundCat && lostCat === foundCat ? 20 : 0
    earned += breakdown['category']

    // --- Brand (15) ---
    var lostBrand = normalizeBrand(lost.getValue('brand'))
    var foundBrand = normalizeBrand(found.getValue('brand'))
    breakdown['brand'] = 0
    if (lostBrand && foundBrand) {
        available += 15
        if (lostBrand === foundBrand || lostBrand.indexOf(foundBrand) === 0 || foundBrand.indexOf(lostBrand) === 0) {
            breakdown['brand'] = 15
        } else {
            breakdown['brand'] = -15
            contradiction = true
        }
        earned += breakdown['brand']
    }

    // --- Colour (15) ---
    var lostColour = normalizeColour(lost.getValue('colour'))
    var foundColour = normalizeColour(found.getValue('colour'))
    breakdown['colour'] = 0
    if (lostColour.exact && foundColour.exact) {
        available += 15
        if (lostColour.exact === foundColour.exact) breakdown['colour'] = 15
        else if (lostColour.family === foundColour.family) breakdown['colour'] = 10
        else {
            breakdown['colour'] = -15
            contradiction = true
        }
        earned += breakdown['colour']
    }

    // --- Location (10) ---
    var lostLoc = lost.getValue('last_seen_location') || ''
    var foundLoc = found.getValue('found_location') || ''
    breakdown['location'] = 0
    if (lostLoc && foundLoc) {
        available += 10
        breakdown['location'] = lostLoc === foundLoc ? 10 : 0
        earned += breakdown['location']
    }

    // --- Date (10), directional ---
    var lostDateStr = lost.getValue('last_seen_date') || ''
    var foundDateStr = found.getValue('found_date') || ''
    breakdown['date'] = 0
    if (lostDateStr && foundDateStr) {
        available += 10
        try {
            var lostMs = new GlideDateTime(lostDateStr).getNumericValue()
            var foundMs = new GlideDateTime(foundDateStr).getNumericValue()
            var hourMs = 1000 * 60 * 60
            if (foundMs < lostMs - hourMs) {
                breakdown['date_conflict'] = 1 // found before it was last seen
            } else {
                var diffDays = Math.abs(foundMs - lostMs) / (24 * hourMs)
                if (diffDays <= 1) breakdown['date'] = 10
                else if (diffDays <= 3) breakdown['date'] = 7
                else if (diffDays <= 7) breakdown['date'] = 4
            }
        } catch (dtErr: any) {
            gs.warn('Scoring date parse skipped: ' + dtErr.message)
        }
        earned += breakdown['date']
    }

    // --- Description (30) ---
    var lostTokens = tokenizeCleanText((lost.getValue('item_title') || '') + ' ' + (lost.getValue('description') || ''))
    var foundTokens = tokenizeCleanText((found.getValue('item_title') || '') + ' ' + (found.getValue('description') || ''))
    breakdown['description'] = 0
    if (lostTokens.length > 0 && foundTokens.length > 0) {
        available += 30
        var lookup: Record<string, boolean> = {}
        for (var j = 0; j < foundTokens.length; j++) lookup[foundTokens[j]] = true
        var overlap = 0
        for (var i = 0; i < lostTokens.length; i++) if (lookup[lostTokens[i]]) overlap++
        var dice = (2 * overlap) / (lostTokens.length + foundTokens.length)
        // Short texts rarely overlap fully; scale so 60% overlap already earns full points
        breakdown['description'] = Math.min(30, Math.round((dice / 0.6) * 30))
        earned += breakdown['description']
    }

    var denom = Math.max(available, MIN_DENOMINATOR)
    var score = Math.round((Math.max(0, earned) / denom) * 100)

    // --- Photo (15), additive only ---
    var photo = photoPoints(lost, found)
    if (photo >= 0) {
        breakdown['photo'] = photo
        var photoScore = Math.round((Math.max(0, earned + photo) / Math.max(available + PHOTO_POINTS, MIN_DENOMINATOR)) * 100)
        if (photoScore > score) {
            score = photoScore
            available += PHOTO_POINTS
        }
    }
    if (contradiction) score = Math.min(score, breakdown['brand'] < 0 ? 49 : 74)
    // High needs at least one distinguishing attribute (brand or colour) compared on both sides
    if (!(lostBrand && foundBrand) && !(lostColour.exact && foundColour.exact)) score = Math.min(score, 74)
    if (breakdown['date_conflict']) score = Math.min(score, 49)
    score = Math.max(0, Math.min(100, score))
    breakdown['available'] = available
    if (contradiction) breakdown['contradiction'] = 1
    return { score: score, breakdown: breakdown }
}

/**
 * Determines the confidence band from a score.
 */
export function getBand(score: number): string {
    if (score >= 75) return 'high'
    if (score >= 50) return 'medium'
    return 'low'
}

export interface AiMatchInfo {
    ruleScore: number
    aiScore: number
    aiReason: string
}

/** final = round(rule * (100 - weight) / 100 + ai * weight / 100) */
export function blendScore(ruleScore: number, aiScore: number, weight: number): number {
    return Math.round((ruleScore * (100 - weight)) / 100 + (aiScore * weight) / 100)
}

/** Share of the AI Agent's score in the final score, 0-100 (default 40). */
export function getAiWeight(): number {
    var n = parseInt(String(gs.getProperty('x_2334487_lost_and.ai.weight', '40')), 10)
    return isNaN(n) ? 40 : Math.max(0, Math.min(100, n))
}

/** The AI opinion already saved on a match, or undefined when there is none. */
function savedAiOpinion(match: GlideRecord, ruleScore: number): AiMatchInfo | undefined {
    if (String(match.getValue('scoring_method') || '') !== 'rules_ai') return undefined
    var aiScore = parseInt(String(match.getValue('ai_score')), 10)
    if (isNaN(aiScore)) return undefined
    return { ruleScore: ruleScore, aiScore: aiScore, aiReason: String(match.getValue('ai_reason') || '') }
}

/**
 * True when an update changed none of the given facts, so an AI opinion formed on them still holds.
 * A photo description arriving after the AI Agent ran is the usual case.
 */
export function factsUnchanged(current: GlideRecord, previous: GlideRecord | null, fields: string[]): boolean {
    if (!previous) return false
    for (var i = 0; i < fields.length; i++) {
        if (String(current.getValue(fields[i]) || '') !== String(previous.getValue(fields[i]) || '')) return false
    }
    return true
}

function applyScoringFields(gr: GlideRecord, score: number, ai?: AiMatchInfo): void {
    if (ai) {
        gr.setValue('scoring_method', 'rules_ai')
        gr.setValue('rule_score', ai.ruleScore)
        gr.setValue('ai_score', ai.aiScore)
        gr.setValue('ai_reason', ai.aiReason)
    } else {
        // Rule-only (re)score: the facts changed, so an earlier AI opinion no longer holds
        gr.setValue('scoring_method', 'rules')
        gr.setValue('rule_score', score)
        gr.setValue('ai_score', '')
        gr.setValue('ai_reason', '')
    }
}

/**
 * Creates or updates a match suggestion. Never overwrites Accepted, Rejected or Superseded.
 * keepAi: keep an AI opinion already saved on the match and blend it with the new rule score.
 * Outbound WhatsApp alerts are handled asynchronously via Async Business Rules.
 */
export function upsertMatchSuggestion(
    lostSysId: string,
    foundSysId: string,
    score: number,
    band: string,
    breakdown: Record<string, number>,
    ai?: AiMatchInfo,
    keepAi?: boolean
): void {
    var existing = new GlideRecord('x_2334487_lost_and_match')
    existing.addQuery('lost_item', lostSysId)
    existing.addQuery('found_item', foundSysId)
    existing.setLimit(1)
    existing.query()

    if (existing.next()) {
        var currentStatus = existing.getValue('status')
        if (currentStatus === 'accepted' || currentStatus === 'rejected' || currentStatus === 'superseded') {
            return // Never overwrite human decisions or suggestions closed because another match was accepted
        }
        if (!ai && keepAi) {
            ai = savedAiOpinion(existing, score)
            if (ai) {
                score = blendScore(ai.ruleScore, ai.aiScore, getAiWeight())
                band = getBand(score)
            }
        }
        existing.setValue('confidence_score', score)
        existing.setValue('band', band)
        existing.setValue('score_breakdown', JSON.stringify(breakdown))
        applyScoringFields(existing, score, ai)
        existing.setValue('status', 'suggested')
        existing.update()
    } else {
        var match = new GlideRecord('x_2334487_lost_and_match')
        match.initialize()
        match.setValue('lost_item', lostSysId)
        match.setValue('found_item', foundSysId)
        match.setValue('confidence_score', score)
        match.setValue('band', band)
        match.setValue('score_breakdown', JSON.stringify(breakdown))
        applyScoringFields(match, score, ai)
        match.setValue('status', 'suggested')
        match.insert()
    }
}

/**
 * Score a Found Item against all Open Lost Items in the same category, isolating per-iteration errors.
 */
export function scoreFoundAgainstOpenLost(foundRecord: GlideRecord, keepAi?: boolean): void {
    var foundSysId = String(foundRecord.getUniqueValue() || '')
    var foundCategory = String(foundRecord.getValue('category') || '')
    if (!foundSysId || !foundCategory) return

    var lost = new GlideRecord('x_2334487_lost_and_lost_item')
    lost.addQuery('category', foundCategory)
    lost.addQuery('state', 'open')
    lost.query()

    while (lost.next()) {
        try {
            var result = computeMatchScore(lost, foundRecord)
            if (result.score >= MATCH_THRESHOLD) {
                upsertMatchSuggestion(lost.getUniqueValue(), foundSysId, result.score, getBand(result.score), result.breakdown, undefined, keepAi)
            } else {
                retractSuggestion(lost.getUniqueValue(), foundSysId)
            }
        } catch (iterErr: any) {
            gs.error('Scoring error for found=' + foundSysId + ' vs lost=' + lost.getUniqueValue() + ': ' + iterErr.message)
        }
    }
}

/**
 * Score a Lost Item against all Stored Found Items in the same category, isolating per-iteration errors.
 */
export function scoreLostAgainstStoredFound(lostRecord: GlideRecord, keepAi?: boolean): void {
    var lostSysId = String(lostRecord.getUniqueValue() || '')
    var lostCategory = String(lostRecord.getValue('category') || '')
    if (!lostSysId || !lostCategory) return

    var found = new GlideRecord('x_2334487_lost_and_found_item')
    found.addQuery('category', lostCategory)
    found.addQuery('state', 'IN', 'stored,pending_dropoff')
    found.query()

    while (found.next()) {
        try {
            var result = computeMatchScore(lostRecord, found)
            if (result.score >= MATCH_THRESHOLD) {
                upsertMatchSuggestion(lostSysId, found.getUniqueValue(), result.score, getBand(result.score), result.breakdown, undefined, keepAi)
            } else {
                retractSuggestion(lostSysId, found.getUniqueValue())
            }
        } catch (iterErr: any) {
            gs.error('Scoring error for lost=' + lostSysId + ' vs found=' + found.getUniqueValue() + ': ' + iterErr.message)
        }
    }
}


/**
 * A still-open suggestion whose rescore fell below the threshold is closed as Superseded (LF-12).
 */
export function retractSuggestion(lostSysId: string, foundSysId: string): void {
    var m = new GlideRecord('x_2334487_lost_and_match')
    m.addQuery('lost_item', lostSysId)
    m.addQuery('found_item', foundSysId)
    m.addQuery('status', 'suggested')
    m.query()
    while (m.next()) {
        m.setValue('status', 'superseded')
        m.update()
    }
}

/**
 * Closes every open suggestion for an item that is no longer available (returned, withdrawn, disposed...) (LF-12).
 * field: 'lost_item' or 'found_item'
 */
export function retractSuggestionsForItem(field: string, itemSysId: string, exceptMatchId?: string): void {
    if (!itemSysId) return
    var m = new GlideRecord('x_2334487_lost_and_match')
    m.addQuery(field, itemSysId)
    m.addQuery('status', 'suggested')
    if (exceptMatchId) m.addQuery('sys_id', '!=', exceptMatchId)
    m.query()
    while (m.next()) {
        m.setValue('status', 'superseded')
        m.update()
    }
}

/**
 * After an accepted match is undone (claim rejected or desk reversal), suggestions that were superseded only
 * because of that acceptance go back to Suggested, if both of their items are still available (LF-11).
 */
export function restoreSupersededForItems(lostSysId: string, foundSysId: string): void {
    var m = new GlideRecord('x_2334487_lost_and_match')
    var qc = m.addQuery('lost_item', lostSysId)
    qc.addOrCondition('found_item', foundSysId)
    m.addQuery('status', 'superseded')
    m.query()
    while (m.next()) {
        var lost = new GlideRecord('x_2334487_lost_and_lost_item')
        var found = new GlideRecord('x_2334487_lost_and_found_item')
        if (!lost.get(String(m.getValue('lost_item'))) || String(lost.getValue('state')) !== 'open') continue
        if (!found.get(String(m.getValue('found_item')))) continue
        var fs = String(found.getValue('state'))
        if (fs !== 'stored' && fs !== 'pending_dropoff') continue
        var rescored = computeMatchScore(lost, found)
        if (rescored.score < MATCH_THRESHOLD) continue
        m.setValue('status', 'suggested')
        m.setValue('confidence_score', rescored.score)
        m.setValue('band', getBand(rescored.score))
        m.setValue('score_breakdown', JSON.stringify(rescored.breakdown))
        m.update()
    }
}
