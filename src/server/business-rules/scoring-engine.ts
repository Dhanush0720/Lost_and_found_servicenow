import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'

function tokenizeCleanText(rawText: string): string[] {
    var cleaned = String(rawText || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
    var parts = cleaned.split(/\s+/)
    var seen: Record<string, boolean> = {}
    var tokens: string[] = []
    for (var i = 0; i < parts.length; i++) {
        var w = parts[i]
        if (w.length > 2 && !seen[w]) {
            seen[w] = true
            tokens.push(w)
        }
    }
    return tokens
}

/**
 * Scoring engine: compares a lost item against a found item.
 * Weights total 100:
 *   description similarity 30, category 20, brand 15, colour 15, location 10, date 10
 * Blank brand/colour: 0 points when both are blank; 5 points when only one side is provided.
 * Description uses punctuation-stripped symmetric Dice token overlap.
 */
export function computeMatchScore(lost: GlideRecord, found: GlideRecord): { score: number; breakdown: Record<string, number> } {
    var breakdown: Record<string, number> = {}
    var total = 0

    // --- Category (20) ---
    var lostCat = lost.getValue('category') || ''
    var foundCat = found.getValue('category') || ''
    if (lostCat && foundCat && lostCat === foundCat) {
        breakdown['category'] = 20
        total += 20
    } else {
        breakdown['category'] = 0
    }

    // --- Brand (15) ---
    var lostBrand = (lost.getValue('brand') || '').toLowerCase().trim()
    var foundBrand = (found.getValue('brand') || '').toLowerCase().trim()
    if (!lostBrand && !foundBrand) {
        breakdown['brand'] = 0
    } else if (!lostBrand || !foundBrand) {
        breakdown['brand'] = 5 // partial uncertainty only when one side gave brand
        total += 5
    } else if (lostBrand === foundBrand) {
        breakdown['brand'] = 15
        total += 15
    } else {
        breakdown['brand'] = 0
    }

    // --- Colour (15) ---
    var lostColour = (lost.getValue('colour') || '').toLowerCase().trim()
    var foundColour = (found.getValue('colour') || '').toLowerCase().trim()
    if (!lostColour && !foundColour) {
        breakdown['colour'] = 0
    } else if (!lostColour || !foundColour) {
        breakdown['colour'] = 5 // partial uncertainty only when one side gave colour
        total += 5
    } else if (lostColour === foundColour) {
        breakdown['colour'] = 15
        total += 15
    } else {
        breakdown['colour'] = 0
    }

    // --- Location (10) ---
    var lostLoc = lost.getValue('last_seen_location') || ''
    var foundLoc = found.getValue('found_location') || ''
    if (lostLoc && foundLoc && lostLoc === foundLoc) {
        breakdown['location'] = 10
        total += 10
    } else {
        breakdown['location'] = 0
    }

    // --- Date proximity (10) ---
    var lostDateStr = lost.getValue('last_seen_date') || ''
    var foundDateStr = found.getValue('found_date') || ''
    breakdown['date'] = 0
    if (lostDateStr && foundDateStr) {
        try {
            var lostDate = new GlideDateTime(lostDateStr)
            var foundDate = new GlideDateTime(foundDateStr)
            var diffMs = Math.abs(lostDate.getNumericValue() - foundDate.getNumericValue())
            var diffDays = diffMs / (1000 * 60 * 60 * 24)
            if (diffDays <= 1) {
                breakdown['date'] = 10
                total += 10
            } else if (diffDays <= 3) {
                breakdown['date'] = 7
                total += 7
            } else if (diffDays <= 7) {
                breakdown['date'] = 4
                total += 4
            }
        } catch (dtErr: any) {
            gs.warn('Scoring date parse skipped: ' + dtErr.message)
        }
    }

    // --- Description similarity (30) - symmetric Dice coefficient without punctuation ---
    var lostTokens = tokenizeCleanText(lost.getValue('description') || '')
    var foundTokens = tokenizeCleanText(found.getValue('description') || '')
    if (lostTokens.length > 0 && foundTokens.length > 0) {
        var foundLookup: Record<string, boolean> = {}
        for (var j = 0; j < foundTokens.length; j++) {
            foundLookup[foundTokens[j]] = true
        }
        var overlapCount = 0
        for (var i = 0; i < lostTokens.length; i++) {
            if (foundLookup[lostTokens[i]]) {
                overlapCount++
            }
        }
        var dice = (2 * overlapCount) / (lostTokens.length + foundTokens.length)
        var descScore = Math.round(dice * 30)
        breakdown['description'] = descScore
        total += descScore
    } else {
        breakdown['description'] = 0
    }

    return { score: total, breakdown: breakdown }
}

/**
 * Determines the confidence band from a score.
 */
export function getBand(score: number): string {
    if (score >= 75) return 'high'
    if (score >= 50) return 'medium'
    return 'low'
}

/**
 * Creates or updates a match suggestion. Never overwrites Accepted or Rejected.
 * Outbound WhatsApp alerts are handled asynchronously via Async Business Rules.
 */
export interface AiMatchInfo {
    ruleScore: number
    aiScore: number
    aiReason: string
}

function applyScoringFields(gr: GlideRecord, score: number, ai?: AiMatchInfo): void {
    if (ai) {
        gr.setValue('scoring_method', 'rules_ai')
        gr.setValue('rule_score', ai.ruleScore)
        gr.setValue('ai_score', ai.aiScore)
        gr.setValue('ai_reason', ai.aiReason)
    } else {
        // Rule-only (re)score: clear any stale AI opinion; the async AI step re-runs afterwards if enabled
        gr.setValue('scoring_method', 'rules')
        gr.setValue('rule_score', score)
        gr.setValue('ai_score', '')
        gr.setValue('ai_reason', '')
    }
}

export function upsertMatchSuggestion(
    lostSysId: string,
    foundSysId: string,
    score: number,
    band: string,
    breakdown: Record<string, number>,
    ai?: AiMatchInfo
): void {
    var existing = new GlideRecord('x_2334487_lost_and_match')
    existing.addQuery('lost_item', lostSysId)
    existing.addQuery('found_item', foundSysId)
    existing.setLimit(1)
    existing.query()

    if (existing.next()) {
        var currentStatus = existing.getValue('status')
        if (currentStatus === 'accepted' || currentStatus === 'rejected') {
            return // Never overwrite accepted or rejected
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
export function scoreFoundAgainstOpenLost(foundRecord: GlideRecord): void {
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
            if (result.score >= 30) {
                var band = getBand(result.score)
                upsertMatchSuggestion(
                    lost.getUniqueValue(),
                    foundSysId,
                    result.score,
                    band,
                    result.breakdown
                )
            }
        } catch (iterErr: any) {
            gs.error('Scoring error for found=' + foundSysId + ' vs lost=' + lost.getUniqueValue() + ': ' + iterErr.message)
        }
    }
}

/**
 * Score a Lost Item against all Stored Found Items in the same category, isolating per-iteration errors.
 */
export function scoreLostAgainstStoredFound(lostRecord: GlideRecord): void {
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
            if (result.score >= 30) {
                var band = getBand(result.score)
                upsertMatchSuggestion(
                    lostSysId,
                    found.getUniqueValue(),
                    result.score,
                    band,
                    result.breakdown
                )
            }
        } catch (iterErr: any) {
            gs.error('Scoring error for lost=' + lostSysId + ' vs found=' + found.getUniqueValue() + ': ' + iterErr.message)
        }
    }
}
