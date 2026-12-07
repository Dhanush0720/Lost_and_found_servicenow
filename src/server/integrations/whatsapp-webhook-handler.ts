import { gs, GlideRecord, GlideAggregate, GlideDateTime, GlideSysAttachment } from '@servicenow/glide'
import { sendWhatsAppMessage } from './twilio-service.ts'

var MAX_IMAGE_BYTES = 5 * 1024 * 1024
var ALLOWED_IMAGE_MIMES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

function constantTimeEquals(a: string, b: string): boolean {
    if (!a || !b || a.length !== b.length) return false
    var diff = 0
    for (var i = 0; i < a.length; i++) {
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
    }
    return diff === 0
}

function verifyWebhookSecret(request: any): boolean {
    var expected = String(gs.getProperty('x_2334487_lost_and.whatsapp.webhook_secret', '') || '').trim()
    if (!expected) return false
    var provided = ''
    if (request && typeof request.getHeader === 'function') {
        provided = String(request.getHeader('X-Webhook-Secret') || request.getHeader('x-webhook-secret') || '').trim()
    }
    return constantTimeEquals(provided, expected)
}

function isRateLimited(senderPhone: string): boolean {
    try {
        var oneMinAgo = new GlideDateTime()
        oneMinAgo.addSeconds(-60)
        var cutoffStr = oneMinAgo.getValue()
        var tables = ['x_2334487_lost_and_lost_item', 'x_2334487_lost_and_found_item']
        var globalRecent = 0
        var senderRecent = 0
        var cleanDigits = String(senderPhone || '').replace(/[^0-9]/g, '')

        for (var i = 0; i < tables.length; i++) {
            var gaGlobal = new GlideAggregate(tables[i])
            gaGlobal.addQuery('sys_created_on', '>=', cutoffStr)
            gaGlobal.addQuery('wa_message_id', '!=', '')
            gaGlobal.addAggregate('COUNT', 'sys_id')
            gaGlobal.query()
            if (gaGlobal.next()) {
                globalRecent += parseInt(gaGlobal.getAggregate('COUNT', 'sys_id') || '0', 10)
            }

            if (cleanDigits) {
                var gaSender = new GlideAggregate(tables[i])
                gaSender.addQuery('sys_created_on', '>=', cutoffStr)
                gaSender.addQuery('wa_phone', '=', cleanDigits)
                gaSender.addAggregate('COUNT', 'sys_id')
                gaSender.query()
                if (gaSender.next()) {
                    senderRecent += parseInt(gaSender.getAggregate('COUNT', 'sys_id') || '0', 10)
                }
            }
        }
        return globalRecent >= 20 || (cleanDigits !== '' && senderRecent >= 5)
    } catch (e: any) {
        gs.warn('Rate limit check error: ' + e.message)
        return false
    }
}

function sendWhatsAppReply(toPhone: string, messageBody: string): boolean {
    var provider = String(gs.getProperty('x_2334487_lost_and.whatsapp.provider', 'openwa') || 'openwa').toLowerCase()
    if (provider === 'openwa') {
        // Open-WA bridge (whatsapp-sync.js) delivers reply_message directly when reply_sent_by_sn=false
        return false
    }
    return sendWhatsAppMessage(toPhone, messageBody)
}

/**
 * Checks whether this WhatsApp message ID or identical recent content was already recorded.
 */
function findDuplicateRecord(msgId: string, senderPhone: string, messageText: string): { isDuplicate: boolean; recordNumber: string; type: string } {
    var tables = [
        { name: 'x_2334487_lost_and_found_item', type: 'found' },
        { name: 'x_2334487_lost_and_lost_item', type: 'lost' },
    ]
    var cleanDigits = String(senderPhone || '').replace(/[^0-9]/g, '')

    for (var t = 0; t < tables.length; t++) {
        var tbl = tables[t]

        // 1. Exact deduplication by indexed WhatsApp message ID field
        if (msgId) {
            var grById = new GlideRecord(tbl.name)
            grById.addQuery('wa_message_id', msgId)
            grById.setLimit(1)
            grById.query()
            if (grById.next()) {
                return {
                    isDuplicate: true,
                    recordNumber: grById.getValue('number') || '',
                    type: tbl.type,
                }
            }
        }

        // 2. Time-window content deduplication (last 10 minutes from same sender with same text)
        if ((cleanDigits || senderPhone) && messageText) {
            var cutoff = new GlideDateTime()
            cutoff.addSeconds(-600)
            var grRecent = new GlideRecord(tbl.name)
            grRecent.addQuery('sys_created_on', '>=', cutoff.getValue())
            if (cleanDigits) {
                grRecent.addQuery('wa_phone', cleanDigits)
            } else {
                grRecent.addQuery('description', 'CONTAINS', '(' + senderPhone + ')')
            }
            grRecent.orderByDesc('sys_created_on')
            grRecent.setLimit(10)
            grRecent.query()
            while (grRecent.next()) {
                var existingDesc = grRecent.getValue('description') || ''
                if (existingDesc.indexOf(messageText) !== -1) {
                    return {
                        isDuplicate: true,
                        recordNumber: grRecent.getValue('number') || '',
                        type: tbl.type,
                    }
                }
            }
        }
    }

    return { isDuplicate: false, recordNumber: '', type: '' }
}

/**
 * Finds the sender's most recent Lost or Found record created within the last 5 minutes.
 */
function findRecentSenderRecord(cleanDigits: string): { table: string; type: string; sysId: string; number: string; createdOn: string; itemTitle: string } | null {
    if (!cleanDigits) return null
    var cutoff = new GlideDateTime()
    cutoff.addSeconds(-300)
    var cutoffStr = cutoff.getValue()
    var tables = [
        { name: 'x_2334487_lost_and_found_item', type: 'found' },
        { name: 'x_2334487_lost_and_lost_item', type: 'lost' },
    ]
    var latest: { table: string; type: string; sysId: string; number: string; createdOn: string; itemTitle: string } | null = null

    for (var i = 0; i < tables.length; i++) {
        var gr = new GlideRecord(tables[i].name)
        gr.addQuery('sys_created_on', '>=', cutoffStr)
        gr.addQuery('wa_phone', cleanDigits)
        gr.orderByDesc('sys_created_on')
        gr.setLimit(1)
        gr.query()
        if (gr.next()) {
            var cOn = String(gr.getValue('sys_created_on') || '')
            if (!latest || cOn > latest.createdOn) {
                latest = {
                    table: tables[i].name,
                    type: tables[i].type,
                    sysId: gr.getUniqueValue(),
                    number: gr.getValue('number') || '',
                    createdOn: cOn,
                    itemTitle: gr.getValue('item_title') || '',
                }
            }
        }
    }
    return latest
}

/**
 * Returns true if the message appears to be a follow-up (photo-only or detail note) rather than a new report.
 */
function isFollowUpMessage(rawText: string, hasPhoto: boolean): boolean {
    var txt = String(rawText || '').replace(/\r/g, '').trim()
    if (hasPhoto && (!txt || txt.toLowerCase() === 'found item photo sent via whatsapp')) return true
    if (!txt) return false

    // Structured template or explicit new report declarations always create a dedicated record
    if (/^\s*[^a-z0-9\n]*Item:\s+/im.test(txt)) return false
    if (/^\s*[^a-z0-9\n]*(?:Dropped at|Last seen):\s+/im.test(txt)) return false
    if (/hi\s+campus\s+lost\s*(&|and)\s*found/i.test(txt)) return false
    if (/\b(?:i\s+lost|i\s+found|lost\s+(?:my|a|an)|found\s+(?:a|an)|missing\s+my)\b/i.test(txt)) return false
    if (/^(?:lost|found)\b/i.test(txt)) return false

    return true
}

var CATEGORY_RULES: { category: string; pattern: RegExp }[] = [
    { category: 'id_card', pattern: /\b(?:id|id\s*card|identity\s*card|student\s*card|college\s*card|hall\s*ticket)\b/ },
    { category: 'laptop', pattern: /\b(?:laptops?|macbook|chromebook|dell|hp|lenovo|asus|acer|thinkpad)\b/ },
    { category: 'phone', pattern: /\b(?:phones?|mobile|iphone|smartphone|android|samsung|redmi|oneplus|vivo|oppo|realme)\b/ },
    { category: 'keys', pattern: /\b(?:keys?|keychain|key\s*chain|key\s*ring)\b/ },
    { category: 'wallet', pattern: /\b(?:wallets?|purse)\b/ },
    { category: 'book', pattern: /\b(?:books?|textbook|notebook|record\s*book|notes)\b/ },
    { category: 'bag', pattern: /\b(?:bags?|backpack|handbag|sling\s*bag)\b/ },
    { category: 'accessory', pattern: /\b(?:watch|earbuds|airpods|earphones|headphones|charger|spectacles|glasses|bottle|umbrella|calculator)\b/ },
]

/**
 * Category from free text using whole-word rules (LF-08). "inside", "did", "monkey" no longer match.
 */
export function detectWhatsAppCategory(text: string): string {
    var lower = String(text || '').toLowerCase()
    for (var i = 0; i < CATEGORY_RULES.length; i++) {
        if (CATEGORY_RULES[i].pattern.test(lower)) return CATEGORY_RULES[i].category
    }
    return 'other'
}

/**
 * Lost / found intent from free text using whole-word rules (LF-08). Returns '' when neither is clear.
 * Found wins when both appear (e.g. "found the bag someone lost").
 */
export function detectWhatsAppIntent(text: string): string {
    var lower = String(text || '').toLowerCase()
    if (/\b(?:found|find|picked\s+up|dropped\s+at|handing\s+in|hand\s+in|handed\s+in)\b/.test(lower)) return 'found'
    if (/\b(?:lost|missing|misplaced|forgot|forgotten|last\s+seen)\b/.test(lower)) return 'lost'
    return ''
}

function capitalizeFirst(s: string): string {
    var trimmed = String(s || '').trim()
    if (!trimmed) return ''
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

/**
 * Matches a campus location reference from free-text message content.
 */
function findLocationFromText(text: string): { sysId: string; name: string } {
    var lower = text.toLowerCase()
    var grLoc = new GlideRecord('x_2334487_lost_and_location')
    grLoc.query()
    while (grLoc.next()) {
        var locName = grLoc.getValue('name') || ''
        if (locName && lower.indexOf(locName.toLowerCase()) !== -1) {
            return { sysId: grLoc.getUniqueValue(), name: locName }
        }
    }
    return { sysId: '', name: '' }
}

/**
 * Resolves the active sys_user who owns this WhatsApp number (LF-15).
 * 1. Exact match on the normalised number (+<digits>), as stored by portal self-registration.
 * 2. Otherwise a last-10-digit match, accepted only when exactly one active user has it (no guessing).
 */
function findUserByPhone(phoneRaw: string): { sysId: string; name: string } {
    try {
        var digits = String(phoneRaw || '').replace(/[^0-9]/g, '')
        if (digits.length < 10) return { sysId: '', name: '' }
        var tail = digits.slice(-10)

        var exact = new GlideRecord('sys_user')
        exact.addActiveQuery()
        exact.addQuery('mobile_phone', 'IN', '+' + digits + ',' + digits)
        exact.setLimit(2)
        exact.query()
        if (exact.next()) {
            return { sysId: exact.getUniqueValue(), name: exact.getValue('name') || exact.getValue('user_name') || '' }
        }

        var grUser = new GlideRecord('sys_user')
        grUser.addActiveQuery()
        var qc = grUser.addQuery('mobile_phone', 'ENDSWITH', tail)
        qc.addOrCondition('phone', 'ENDSWITH', tail)
        grUser.setLimit(2)
        grUser.query()
        var found: { sysId: string; name: string } = { sysId: '', name: '' }
        var hits = 0
        while (grUser.next()) {
            hits++
            found = { sysId: grUser.getUniqueValue(), name: grUser.getValue('name') || grUser.getValue('user_name') || '' }
        }
        if (hits === 1) return found
        if (hits > 1) gs.warn('WhatsApp sender matches more than one user; report left unassigned until the owner registers.')
    } catch (e: any) {
        gs.warn('WhatsApp user lookup skipped: ' + e.message)
    }
    return { sysId: '', name: '' }
}

/**
 * Validates photo payload against 5 MB limit and JPEG/PNG/WebP allow-list.
 */
function validatePhotoPayload(photoData: string, mimeInput?: string): { valid: boolean; status: number; error: string; mimeType: string; base64Str: string } {
    var mimeType = String(mimeInput || 'image/jpeg').toLowerCase().trim()
    var base64Str = String(photoData || '').trim()

    if (base64Str.indexOf('data:') === 0) {
        var commaIdx = base64Str.indexOf(',')
        if (commaIdx === -1) {
            return { valid: false, status: 400, error: 'Malformed data URI for image attachment', mimeType: '', base64Str: '' }
        }
        var header = base64Str.substring(5, commaIdx).toLowerCase()
        var semiIdx = header.indexOf(';')
        var declaredMime = semiIdx !== -1 ? header.substring(0, semiIdx).trim() : header.trim()
        if (declaredMime) mimeType = declaredMime
        base64Str = base64Str.substring(commaIdx + 1)
    }

    base64Str = base64Str.replace(/\s+/g, '')
    if (ALLOWED_IMAGE_MIMES.indexOf(mimeType) === -1) {
        return { valid: false, status: 400, error: 'Unsupported image type. Allowed: JPEG, PNG, WebP', mimeType: '', base64Str: '' }
    }
    if (!base64Str || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64Str)) {
        return { valid: false, status: 400, error: 'Invalid base64 image payload', mimeType: '', base64Str: '' }
    }

    var padding = base64Str.endsWith('==') ? 2 : (base64Str.endsWith('=') ? 1 : 0)
    var byteLen = Math.floor((base64Str.length * 3) / 4) - padding
    if (byteLen > MAX_IMAGE_BYTES) {
        return { valid: false, status: 413, error: 'Image attachment exceeds 5 MB limit', mimeType: '', base64Str: '' }
    }

    // Verify file magic signature matches JPEG (/9j/), PNG (iVBOR), or WebP (UklGR)
    var validMagic =
        ((mimeType === 'image/jpeg' || mimeType === 'image/jpg') && base64Str.indexOf('/9j/') === 0) ||
        (mimeType === 'image/png' && base64Str.indexOf('iVBOR') === 0) ||
        (mimeType === 'image/webp' && base64Str.indexOf('UklGR') === 0)
    if (!validMagic) {
        return { valid: false, status: 400, error: 'Image content does not match allowed JPEG/PNG/WebP signature', mimeType: '', base64Str: '' }
    }

    var normalizedMime = mimeType === 'image/jpg' ? 'image/jpeg' : mimeType
    return { valid: true, status: 200, error: '', mimeType: normalizedMime, base64Str: base64Str }
}

/**
 * Attaches validated base64 photo sent via WhatsApp onto the created Lost or Found record.
 */
function attachPhotoToRecord(grRecord: any, base64Str: string, mimeType: string): boolean {
    try {
        if (!base64Str) return false
        var ext = mimeType.indexOf('png') !== -1 ? 'png' : (mimeType.indexOf('webp') !== -1 ? 'webp' : 'jpg')
        var sa = new GlideSysAttachment()
        sa.writeBase64(grRecord, 'whatsapp_photo.' + ext, mimeType, base64Str)
        return true
    } catch (e: any) {
        gs.warn('WhatsApp photo attachment skipped: ' + e.message)
        return false
    }
}

/**
 * Checks whether a message is a system/bot/echo notification that must not become a table record.
 */
function isSystemOrBotMessage(senderRaw: string, messageText: string): boolean {
    if (!senderRaw) return false
    var s = senderRaw.toLowerCase()
    if (s === '0@c.us' || s.indexOf('status@broadcast') !== -1 || s.indexOf('@newsletter') !== -1) {
        return true
    }

    var lower = messageText.toLowerCase()
    if (
        lower.indexOf('lost & found report confirmed') === 0 ||
        lower.indexOf('report id: lost') !== -1 ||
        lower.indexOf('report id: found') !== -1 ||
        lower.indexOf('your found report has been recorded in desk custody as') !== -1 ||
        lower.indexOf('your lost property report has been recorded as') !== -1 ||
        lower.indexOf('lost & found alert:') === 0 ||
        lower.indexOf('lost & found update:') === 0 ||
        lower.indexOf('configure your whatsapp sandbox') !== -1 ||
        lower.indexOf('you said :') === 0
    ) {
        return true
    }

    return false
}

/**
 * Handles incoming WhatsApp webhook messages from Open-WA or Twilio.
 * Automatically extracts details, deduplicates, and creates a single record in Found Items or Lost Items.
 */
export function handleWhatsAppInbound(request: any, response: any): void {
    try {
        if (!verifyWebhookSecret(request)) {
            response.setStatus(401)
            response.setBody({ error: 'Unauthorized: invalid or missing X-Webhook-Secret header' })
            return
        }

        var payload: any = {}
        if (request.body && request.body.data) {
            payload = request.body.data
        } else if (request.body && request.body.dataString) {
            try {
                payload = JSON.parse(request.body.dataString)
            } catch (e) {
                payload = {}
            }
        }

        // Ignore own outgoing messages if forwarded
        if (payload.fromMe === true) {
            response.setStatus(200)
            response.setBody({ success: true, ignored: true, reason: 'fromMe outgoing message' })
            return
        }

        // Extract message text, ID, and sender
        var messageText = ''
        var senderPhone = ''
        var senderName = 'WhatsApp User'
        var msgId = String(payload.message_id || payload.id || payload.MessageSid || '').trim()

        if (payload.body) {
            messageText = String(payload.body).trim()
        } else if (payload.content) {
            messageText = String(payload.content).trim()
        } else if (payload.text) {
            messageText = String(payload.text).trim()
        } else if (payload.Body) {
            messageText = String(payload.Body).trim()
        }

        var rawFrom = String(payload.from || payload.From || (payload.sender && payload.sender.id) || '')
        if (payload.from) {
            senderPhone = String(payload.from).replace('@c.us', '').replace('@lid', '').trim()
        } else if (payload.From) {
            senderPhone = String(payload.From).replace('whatsapp:', '').trim()
        } else if (payload.sender && payload.sender.id) {
            senderPhone = String(payload.sender.id).replace('@c.us', '').replace('@lid', '').trim()
        }
        senderPhone = senderPhone.replace(/[^0-9+]/g, '')

        if (payload.sender && (payload.sender.pushname || payload.sender.formattedName)) {
            senderName = payload.sender.pushname || payload.sender.formattedName
        } else if (payload.ProfileName) {
            senderName = payload.ProfileName
        }

        var photoData = String(payload.photo_data || payload.media_base64 || payload.photo || '').trim()
        var photoMime = String(payload.photo_mime || payload.media_mime || 'image/jpeg').trim()
        var validatedPhoto: { valid: boolean; status: number; error: string; mimeType: string; base64Str: string } | null = null
        if (photoData) {
            validatedPhoto = validatePhotoPayload(photoData, photoMime)
            if (!validatedPhoto.valid) {
                response.setStatus(validatedPhoto.status)
                response.setBody({ error: validatedPhoto.error })
                return
            }
        }
        var rawMessageText = messageText.replace(/\r/g, '').trim()
        if (!messageText && validatedPhoto) {
            messageText = 'Found item photo sent via WhatsApp'
        }

        if (!messageText) {
            response.setStatus(400)
            response.setBody({ error: 'No message text provided in request' })
            return
        }

        var cleanDigitsPhone = senderPhone.replace(/[^0-9]/g, '')

        if (isRateLimited(senderPhone)) {
            response.setStatus(429)
            response.setBody({ error: 'Rate limit exceeded. Please try again in a minute.' })
            return
        }

        if (isSystemOrBotMessage(rawFrom, messageText)) {
            response.setStatus(200)
            response.setBody({ success: true, ignored: true, reason: 'System or bot message skipped' })
            return
        }

        // If message references an existing Portal submission (e.g. [Ref: FOUND0001003]), do not create a duplicate
        var portalRefMatch = messageText.match(/\[(?:Ref|Portal Ref):\s*((?:FOUND|LOST)\d+)\]/i)
        if (portalRefMatch && portalRefMatch[1]) {
            response.setStatus(200)
            response.setBody({
                success: true,
                duplicate: true,
                record_number: portalRefMatch[1],
                message: 'Linked to existing portal record ' + portalRefMatch[1],
            })
            return
        }

        // Deduplicate against existing ServiceNow records
        var dupCheck = findDuplicateRecord(msgId, senderPhone, messageText)
        if (dupCheck.isDuplicate) {
            response.setStatus(200)
            response.setBody({
                success: true,
                duplicate: true,
                type: dupCheck.type,
                record_number: dupCheck.recordNumber,
                message: 'Duplicate WhatsApp message ignored (already logged as ' + dupCheck.recordNumber + ')',
            })
            return
        }

        // Attach photo-only or text-only follow-up messages from the same sender within 5 minutes to their latest record
        if (cleanDigitsPhone && isFollowUpMessage(rawMessageText, !!validatedPhoto)) {
            var recentRec = findRecentSenderRecord(cleanDigitsPhone)
            if (recentRec) {
                var grFollow = new GlideRecord(recentRec.table)
                if (grFollow.get(recentRec.sysId)) {
                    var followPhotoAttached = false
                    if (validatedPhoto) {
                        followPhotoAttached = attachPhotoToRecord(grFollow, validatedPhoto.base64Str, validatedPhoto.mimeType)
                    }
                    var appendNote =
                        rawMessageText && rawMessageText.toLowerCase() !== 'found item photo sent via whatsapp'
                            ? rawMessageText
                            : ''
                    if (appendNote) {
                        var existingFollowDesc = String(grFollow.getValue('description') || '')
                        grFollow.setValue('description', existingFollowDesc + '\nFollow-up from WhatsApp: ' + appendNote)
                    }
                    if (msgId && !grFollow.getValue('wa_message_id')) {
                        grFollow.setValue('wa_message_id', msgId)
                    }
                    grFollow.update()

                    var followReply =
                        'Lost & Found Report Updated\n' +
                        'Report ID: ' + recentRec.number + '\n' +
                        (followPhotoAttached ? 'Attached your follow-up photo.\n' : '') +
                        (appendNote ? 'Added your follow-up details: ' + appendNote.substring(0, 120) + '\n' : '') +
                        'View portal: ' + String(gs.getProperty('glide.servlet.uri', '') || '').replace(/\/+$/, '') + '/lost_found'
                    var followReplySent = senderPhone ? sendWhatsAppReply(senderPhone, followReply) : false

                    response.setStatus(200)
                    response.setBody({
                        success: true,
                        duplicate: false,
                        updated_existing: true,
                        type: recentRec.type,
                        record_number: recentRec.number,
                        item_title: recentRec.itemTitle,
                        photo_attached: followPhotoAttached,
                        reply_message: followReply,
                        reply_sent_by_sn: followReplySent,
                        message: 'Follow-up attached to existing report ' + recentRec.number,
                    })
                    return
                }
            }
        }

        var normalizedMsg = rawMessageText || messageText
        var lowerText = normalizedMsg.toLowerCase()
        var bodyWithoutGreeting = lowerText.replace(/lost\s*(&|and)\s*found\s*(desk)?/gi, '')

        // Detect Lost vs Found with whole-word matching; messages with no clear intent create nothing (LF-08)
        var intent = detectWhatsAppIntent(bodyWithoutGreeting)
        var isFound = intent === 'found'
        var isLost = intent === 'lost'
        if (!intent) {
            var helpReply =
                'Hi! To report an item to Campus Lost & Found, please send one message like:\n' +
                'I LOST my <item> - last seen at <place>\n' +
                'or\n' +
                'I FOUND a <item> - dropped at <desk>\n' +
                'Add colour, brand and any marks. You can attach a photo.'
            response.setStatus(200)
            response.setBody({
                success: true,
                duplicate: false,
                created: false,
                reason: 'No lost/found intent detected; no record created',
                reply_message: helpReply,
                reply_sent_by_sn: senderPhone ? sendWhatsAppReply(senderPhone, helpReply) : false,
            })
            return
        }

        // Parse structured template fields tolerantly (supports •, -, *, spaces, or bare lines)
        var parsedItemMatch = normalizedMsg.match(/^\s*[^a-z0-9\n]*Item:\s*(.+)$/im)
        var parsedDropMatch = normalizedMsg.match(/^\s*[^a-z0-9\n]*(?:Dropped at|Found at|Location|Last seen):\s*(.+)$/im)
        var parsedNoteMatch = normalizedMsg.match(/^\s*[^a-z0-9\n]*(?:Note|Details|Description):\s*(.+)$/im)

        // Detect Category (use note/full text when template Item is generic 'Other')
        var rawItemVal = parsedItemMatch && parsedItemMatch[1] ? parsedItemMatch[1].trim() : ''
        var rawNoteVal = parsedNoteMatch && parsedNoteMatch[1] ? parsedNoteMatch[1].trim() : ''
        var catTarget = (rawItemVal && rawItemVal.toLowerCase() !== 'other' ? rawItemVal : (rawNoteVal || normalizedMsg)).toLowerCase()
        var category = detectWhatsAppCategory(catTarget)

        // Build clean Item Title (never pick template boilerplate like "I found an item on campus and want to report it:")
        var itemTitle = ''
        if (rawItemVal) {
            if (rawItemVal.toLowerCase() === 'other' && rawNoteVal) {
                itemTitle = capitalizeFirst(rawNoteVal.substring(0, 80))
            } else if (rawNoteVal) {
                itemTitle = rawItemVal + ' (' + rawNoteVal.substring(0, 40) + ')'
            } else {
                itemTitle = rawItemVal
            }
        } else {
            var lines = normalizedMsg.split('\n')
            for (var i = 0; i < lines.length; i++) {
                var cleanLine = lines[i].trim()
                var clLow = cleanLine.toLowerCase()
                if (
                    !cleanLine ||
                    clLow.indexOf('hi campus lost') === 0 ||
                    clLow.indexOf('hello campus lost') === 0 ||
                    clLow.indexOf('i found an item on campus') === 0 ||
                    clLow.indexOf('i lost an item on campus') === 0 ||
                    clLow === '(attaching photo)' ||
                    clLow === 'full message:'
                ) {
                    continue
                }
                var strippedLine = cleanLine.replace(/^(?:hi|hello|hey)[,!]?\s+/i, '').replace(/^(?:i\s+)?(?:found|lost)\s+(?:my|a|an)\s+/i, '').trim()
                itemTitle = capitalizeFirst((strippedLine || cleanLine).substring(0, 80))
                break
            }
        }
        if (!itemTitle || itemTitle.length < 3) {
            itemTitle = (isLost ? 'Lost ' : 'Found ') + category.replace('_', ' ')
        }

        var dropDesk = (parsedDropMatch && parsedDropMatch[1]) ? parsedDropMatch[1].trim() : 'Campus Security Desk'
        var matchedLocation = findLocationFromText(normalizedMsg)
        var matchedLocationId = matchedLocation.sysId
        var matchedLocationName = matchedLocation.name || dropDesk || 'Campus'
        var matchedUser = findUserByPhone(senderPhone)
        var createdNumber = ''
        var categoryDisplay = category.replace('_', ' ')
        categoryDisplay = categoryDisplay.charAt(0).toUpperCase() + categoryDisplay.slice(1)
        var replyMessage = ''
        var replySentBySn = false
        var photoAttached = false
        // LF-35: instance URL from the platform, not hard-coded
        var portalUrl = String(gs.getProperty('glide.servlet.uri', '') || '').replace(/\/+$/, '') + '/lost_found'

        if (isLost) {
            var grLost = new GlideRecord('x_2334487_lost_and_lost_item')
            grLost.initialize()
            grLost.setValue('item_title', itemTitle)
            grLost.setValue('category', category)
            if (matchedLocationId) grLost.setValue('last_seen_location', matchedLocationId)
            // Unknown numbers stay unassigned (not owned by the integration user); registering with this number links them (LF-15)
            grLost.setValue('reporter', matchedUser.sysId || '')
            if (msgId) grLost.setValue('wa_message_id', msgId)
            if (cleanDigitsPhone) grLost.setValue('wa_phone', cleanDigitsPhone)
            // Sender identity lives in dedicated, ACL-protected fields; description holds only the message (LF-03)
            grLost.setValue('wa_sender_name', String(senderName || '').substring(0, 100))
            grLost.setValue('description', normalizedMsg)
            grLost.setValue('state', 'open')
            var lostSysId = grLost.insert()
            if (lostSysId && validatedPhoto) {
                photoAttached = attachPhotoToRecord(grLost, validatedPhoto.base64Str, validatedPhoto.mimeType)
            }
            createdNumber = grLost.getValue('number') || 'LOST'
            categoryDisplay = grLost.getDisplayValue('category') || categoryDisplay

            replyMessage =
                'Lost & Found Report Confirmed\n' +
                'Report ID: ' + createdNumber + '\n' +
                'Type: Lost Item\n' +
                'Item: ' + itemTitle + '\n' +
                'Category: ' + categoryDisplay + '\n' +
                'Last Seen: ' + matchedLocationName + '\n' +
                (photoAttached ? 'Photo: Attached\n' : '') +
                'Status: Open (matching active)\n\n' +
                (matchedUser.sysId
                    ? 'Track online: ' + portalUrl
                    : 'To track and claim online, register with this WhatsApp number: ' + portalUrl + '?id=lf_register')

            if (senderPhone) {
                replySentBySn = sendWhatsAppReply(senderPhone, replyMessage)
            }
        } else {
            // Note: ProcessFoundItemOnInsert BR automatically logs custody & runs scoring
            var grFound = new GlideRecord('x_2334487_lost_and_found_item')
            grFound.initialize()
            grFound.setValue('item_title', itemTitle)
            grFound.setValue('category', category)
            if (matchedLocationId) grFound.setValue('found_location', matchedLocationId)
            if (matchedUser.sysId) grFound.setValue('logged_by', matchedUser.sysId)
            if (msgId) grFound.setValue('wa_message_id', msgId)
            if (cleanDigitsPhone) grFound.setValue('wa_phone', cleanDigitsPhone)
            // Finder identity lives in dedicated, ACL-protected fields; description holds only the message (LF-03)
            grFound.setValue('wa_sender_name', String(senderName || '').substring(0, 100))
            grFound.setValue('description', normalizedMsg)
            grFound.setValue('storage_location', dropDesk)
            // WhatsApp finders have not handed the item to the desk yet (LF-07)
            grFound.setValue('state', 'pending_dropoff')
            var foundSysId = grFound.insert()
            if (foundSysId && validatedPhoto) {
                photoAttached = attachPhotoToRecord(grFound, validatedPhoto.base64Str, validatedPhoto.mimeType)
            }
            createdNumber = grFound.getValue('number') || 'FOUND'
            categoryDisplay = grFound.getDisplayValue('category') || categoryDisplay

            replyMessage =
                'Lost & Found Report Confirmed\n' +
                'Report ID: ' + createdNumber + '\n' +
                'Type: Found Item\n' +
                'Item: ' + itemTitle + '\n' +
                'Category: ' + categoryDisplay + '\n' +
                'Location: ' + matchedLocationName + '\n' +
                'Hand in at: ' + dropDesk + '\n' +
                (photoAttached ? 'Photo: Attached\n' : '') +
                'Status: Awaiting desk drop-off (please hand the item to the desk)\n\n' +
                'View portal: ' + portalUrl

            if (senderPhone) {
                replySentBySn = sendWhatsAppReply(senderPhone, replyMessage)
            }
        }

        response.setStatus(200)
        response.setBody({
            success: true,
            duplicate: false,
            type: isLost ? 'lost' : 'found',
            record_number: createdNumber,
            item_title: itemTitle,
            category: categoryDisplay,
            location: matchedLocationName,
            storage_location: isLost ? '' : dropDesk,
            photo_attached: photoAttached,
            reply_message: replyMessage,
            reply_sent_by_sn: replySentBySn,
            message: 'Report logged successfully in ServiceNow',
        })
    } catch (ex: any) {
        gs.error('Exception in handleWhatsAppInbound: ' + ex.message)
        response.setStatus(500)
        response.setBody({ error: ex.message })
    }
}
