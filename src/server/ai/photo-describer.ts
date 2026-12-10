import { GlideRecord, gs } from '@servicenow/glide'
// ServiceNow AI Lens is reached through the platform's OneExtend API. In a module it must be imported:
// the sn_one_extend global only exists in classic (non-module) scripts.
import { OneExtendUtil } from '@servicenow/glide/sn_one_extend'

export var AI_LENS_CAPABILITY = 'd31eff1197a71210cf3db4d3f153af52'
export var PHOTO_TABLES = ['x_2334487_lost_and_lost_item', 'x_2334487_lost_and_found_item']

// AI Lens accepts jpg, jpeg and png only. Tiny files are skipped: in testing, a 282-byte png never reached
// the model and AI Lens invented a description anyway.
var IMAGE_TYPES: Record<string, boolean> = { 'image/jpeg': true, 'image/jpg': true, 'image/pjpeg': true, 'image/png': true }
export var MIN_PHOTO_BYTES = 5 * 1024
export var MAX_PHOTO_BYTES = 10 * 1024 * 1024
// The text prompt alone is under 120 tokens; any image adds at least about 85 more. A call below this
// many prompt tokens did not include the image, so its answer is not trusted.
export var MIN_PROMPT_TOKENS_WITH_IMAGE = 150

export var PHOTO_PROMPT =
    'Describe the item in this photo for a lost-and-found match: object type, colour, brand, material and ' +
    'distinguishing marks. Describe only what you can see. If you cannot see an image, reply ' +
    '{"description":"NO_IMAGE","tags":[]}. Reply as JSON only: {"description": string, "tags": [string]}.'

export interface PhotoCheck { ok: boolean; reason: string }

/** Pre-call guard: only a real jpg or png of a sensible size is sent to AI Lens. */
export function checkPhotoAttachment(contentType: string, sizeBytes: number): PhotoCheck {
    var type = String(contentType || '').toLowerCase().split(';')[0].trim()
    if (!IMAGE_TYPES[type]) return { ok: false, reason: 'unsupported type ' + (type || 'unknown') }
    if (!(sizeBytes >= MIN_PHOTO_BYTES)) return { ok: false, reason: 'file too small (' + sizeBytes + ' bytes)' }
    if (sizeBytes > MAX_PHOTO_BYTES) return { ok: false, reason: 'file too large (' + sizeBytes + ' bytes)' }
    return { ok: true, reason: '' }
}

export interface ParsedPhoto { ok: boolean; noImage: boolean; description: string; tags: string[]; reason: string }

/** Post-call guard: AI Lens text -> description and tags. Handles code fences, NO_IMAGE and bad JSON. */
export function parseLensResponse(text: string): ParsedPhoto {
    var raw = String(text || '').trim()
    if (!raw) return { ok: false, noImage: false, description: '', tags: [], reason: 'empty response' }
    raw = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
    var start = raw.indexOf('{')
    var end = raw.lastIndexOf('}')
    if (start < 0 || end <= start) return { ok: false, noImage: false, description: '', tags: [], reason: 'no JSON in response' }
    var obj: any
    try {
        obj = JSON.parse(raw.substring(start, end + 1))
    } catch (e) {
        return { ok: false, noImage: false, description: '', tags: [], reason: 'invalid JSON in response' }
    }
    var description = String((obj && obj.description) || '').trim()
    if (description.toUpperCase() === 'NO_IMAGE') return { ok: false, noImage: true, description: '', tags: [], reason: 'model saw no image' }
    if (description.length < 10) return { ok: false, noImage: false, description: '', tags: [], reason: 'description too short' }
    var tags: string[] = []
    var rawTags = obj && obj.tags
    if (Array.isArray(rawTags)) {
        for (var i = 0; i < rawTags.length; i++) {
            var t = String(rawTags[i] || '').replace(/,/g, ' ').trim()
            if (t && tags.indexOf(t.toLowerCase()) < 0) tags.push(t.toLowerCase())
        }
    }
    return { ok: true, noImage: false, description: description.substring(0, 1000), tags: tags, reason: '' }
}

/** Reads the prompt token count AI Lens logged for a call; -1 when it cannot be read. */
function promptTokensForLog(logId: string): number {
    if (!logId) return -1
    try {
        var log = new GlideRecord('sys_generative_ai_log')
        if (!log.get(logId)) return -1
        var n = parseInt(String(log.getValue('prompt_token_count') || ''), 10)
        return isNaN(n) ? -1 : n
    } catch (e) {
        return -1
    }
}

export interface LensResult { ok: boolean; text: string; logId: string; error: string }

/** One AI Lens call for one attachment. */
export function callAiLens(attachmentId: string): LensResult {
    try {
        // executeSecure (what the platform's own AI Lens code calls) is missing from the SDK's type list
        var res: any = (OneExtendUtil as any).executeSecure({
            timeout: 120,
            executionRequests: [{
                payload: { prompt: PHOTO_PROMPT, attachment: [attachmentId] },
                meta: { configFilters: { triggerType: 'client' } },
                capabilityId: AI_LENS_CAPABILITY,
                returnRequest: false,
            }],
        })
        var cap = res && res.capabilities ? res.capabilities[AI_LENS_CAPABILITY] : null
        if (!cap || cap.status !== 'success') {
            return { ok: false, text: '', logId: '', error: String((cap && (cap.error || cap.errorCode)) || (res && res.message) || 'no response') }
        }
        return { ok: true, text: String(cap.response || ''), logId: String(cap.logId || ''), error: '' }
    } catch (e: any) {
        return { ok: false, text: '', logId: '', error: String((e && e.message) || e) }
    }
}

/** Newest image attachment on an item, from the desk form (table name) or the catalog (ZZ_YY prefix). */
export function findLatestPhoto(table: string, itemSysId: string): GlideRecord | null {
    var att = new GlideRecord('sys_attachment')
    var q = att.addQuery('table_name', table)
    q.addOrCondition('table_name', 'ZZ_YY' + table)
    att.addQuery('table_sys_id', itemSysId)
    att.addQuery('content_type', 'STARTSWITH', 'image/')
    att.orderByDesc('sys_created_on')
    att.setLimit(1)
    att.query()
    return att.next() ? att : null
}

function save(table: string, itemSysId: string, fields: Record<string, string>): void {
    var item = new GlideRecord(table)
    if (!item.get(itemSysId)) return
    for (var k in fields) item.setValue(k, fields[k])
    item.update()
}

/**
 * Describes one photo of one item and stores the result on the item. Skips a photo that was already
 * described (or found unusable); a photo that hit an error is tried again.
 * Returns the status written, or '' when nothing was done.
 */
export function describeItemPhoto(table: string, itemSysId: string, att: GlideRecord): string {
    if (PHOTO_TABLES.indexOf(table) < 0 || !itemSysId || !att) return ''
    var attId = String(att.getUniqueValue())
    var item = new GlideRecord(table)
    if (!item.get(itemSysId)) return ''
    var status = String(item.getValue('ai_photo_status') || '')
    if (String(item.getValue('ai_photo_source') || '') === attId && (status === 'done' || status === 'no_image')) return ''

    var check = checkPhotoAttachment(String(att.getValue('content_type') || ''), parseInt(String(att.getValue('size_bytes') || '0'), 10))
    if (!check.ok) {
        gs.info('Lost & Found photo describer: skipped ' + attId + ' on ' + itemSysId + ': ' + check.reason)
        save(table, itemSysId, { ai_photo_status: 'no_image', ai_photo_source: attId, ai_photo_description: '', ai_photo_tags: '' })
        return 'no_image'
    }

    var lens = callAiLens(attId)
    if (!lens.ok) {
        gs.warn('Lost & Found photo describer: AI Lens failed for ' + attId + ' on ' + itemSysId + ': ' + lens.error)
        save(table, itemSysId, { ai_photo_status: 'error', ai_photo_source: attId })
        return 'error'
    }

    var parsed = parseLensResponse(lens.text)
    var tokens = promptTokensForLog(lens.logId)
    if (parsed.ok && tokens >= 0 && tokens < MIN_PROMPT_TOKENS_WITH_IMAGE) {
        parsed = { ok: false, noImage: true, description: '', tags: [], reason: 'only ' + tokens + ' prompt tokens, so the image was not sent' }
    }
    if (!parsed.ok) {
        var newStatus = parsed.noImage ? 'no_image' : 'error'
        gs.warn('Lost & Found photo describer: no description for ' + attId + ' on ' + itemSysId + ': ' + parsed.reason)
        save(table, itemSysId, { ai_photo_status: newStatus, ai_photo_source: attId, ai_photo_description: '', ai_photo_tags: '' })
        return newStatus
    }

    save(table, itemSysId, {
        ai_photo_status: 'done',
        ai_photo_source: attId,
        ai_photo_description: parsed.description,
        ai_photo_tags: parsed.tags.join(', ').substring(0, 500),
    })
    return 'done'
}

/** Async insert rule: describe the photo that came in with a new lost report or found item, if any. */
export function describePhotoOnInsert(current: GlideRecord): void {
    var table = String(current.getTableName())
    var itemSysId = String(current.getUniqueValue())
    var att = findLatestPhoto(table, itemSysId)
    if (att) describeItemPhoto(table, itemSysId, att)
}

export var SWEEP_MAX_CALLS = 20

/**
 * Every 10 minutes: describe photos added in the last 2 hours that have no description yet, for example
 * one added on the desk form after the record was saved. At most SWEEP_MAX_CALLS AI calls per run.
 */
export function describeNewPhotos(): number {
    var att = new GlideRecord('sys_attachment')
    var q = att.addQuery('table_name', 'IN', PHOTO_TABLES.join(','))
    q.addOrCondition('table_name', 'IN', 'ZZ_YY' + PHOTO_TABLES.join(',ZZ_YY'))
    att.addQuery('content_type', 'STARTSWITH', 'image/')
    att.addQuery('sys_created_on', '>=', gs.hoursAgoStart(2))
    att.orderByDesc('sys_created_on')
    att.query()
    var seen: Record<string, boolean> = {}
    var calls = 0
    while (att.next() && calls < SWEEP_MAX_CALLS) {
        var table = String(att.getValue('table_name')).replace(/^ZZ_YY/, '')
        var itemSysId = String(att.getValue('table_sys_id'))
        var key = table + ':' + itemSysId
        if (seen[key]) continue // only the newest photo of each item counts
        seen[key] = true
        var latest = findLatestPhoto(table, itemSysId)
        if (!latest) continue
        var result = describeItemPhoto(table, itemSysId, latest)
        if (result) calls++
    }
    calls += retryErroredPhotos(seen, Math.min(RETRY_MAX_CALLS, SWEEP_MAX_CALLS - calls))
    if (calls > 0) gs.info('Lost & Found photo describer: ' + calls + ' photo(s) processed.')
    return calls
}

export var RETRY_MAX_CALLS = 5

/**
 * Photos that hit an error are retried whatever their age (for example after the instance was down for
 * longer than the 2-hour window), at most once an hour per item and RETRY_MAX_CALLS per run.
 */
function retryErroredPhotos(seen: Record<string, boolean>, maxCalls: number): number {
    var calls = 0
    for (var t = 0; t < PHOTO_TABLES.length && calls < maxCalls; t++) {
        var table = PHOTO_TABLES[t]
        var item = new GlideRecord(table)
        item.addQuery('ai_photo_status', 'error')
        item.addQuery('sys_updated_on', '<', gs.hoursAgoStart(1))
        item.setLimit(maxCalls)
        item.query()
        while (item.next() && calls < maxCalls) {
            var itemSysId = String(item.getUniqueValue())
            if (seen[table + ':' + itemSysId]) continue
            var latest = findLatestPhoto(table, itemSysId)
            if (latest && describeItemPhoto(table, itemSysId, latest)) calls++
        }
    }
    return calls
}
