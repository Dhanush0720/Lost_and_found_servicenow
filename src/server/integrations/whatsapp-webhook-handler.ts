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
            gaGlobal.addQuery('description', 'CONTAINS', '[WA_ID:')
            gaGlobal.addAggregate('COUNT', 'sys_id')
            gaGlobal.query()
            if (gaGlobal.next()) {
                globalRecent += parseInt(gaGlobal.getAggregate('COUNT', 'sys_id') || '0', 10)
            }

            if (cleanDigits) {
                var gaSender = new GlideAggregate(tables[i])
                gaSender.addQuery('sys_created_on', '>=', cutoffStr)
                gaSender.addQuery('description', 'CONTAINS', '[WA_PHONE:' + cleanDigits + ']')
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

    for (var t = 0; t < tables.length; t++) {
        var tbl = tables[t]

        // 1. Exact deduplication by WhatsApp message ID tag
        if (msgId) {
            var grById = new GlideRecord(tbl.name)
            grById.addQuery('description', 'CONTAINS', '[WA_ID:' + msgId + ']')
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
        if (senderPhone && messageText) {
            var cutoff = new GlideDateTime()
            cutoff.addSeconds(-600)
            var grRecent = new GlideRecord(tbl.name)
            grRecent.addQuery('sys_created_on', '>=', cutoff.getValue())
            grRecent.addQuery('description', 'CONTAINS', '(' + senderPhone + ')')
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
 * Resolves a ServiceNow sys_user record matching the WhatsApp phone number (last 10 digits).
 */
function findUserByPhone(phoneRaw: string): { sysId: string; name: string } {
    try {
        var digits = String(phoneRaw || '').replace(/[^0-9]/g, '')
        if (digits.length < 7) return { sysId: '', name: '' }
        var tail = digits.length >= 10 ? digits.slice(-10) : digits

        var grUser = new GlideRecord('sys_user')
        grUser.addActiveQuery()
        var qc = grUser.addQuery('mobile_phone', 'ENDSWITH', tail)
        qc.addOrCondition('phone', 'ENDSWITH', tail)
        grUser.setLimit(1)
        grUser.query()
        if (grUser.next()) {
            return {
                sysId: grUser.getUniqueValue(),
                name: grUser.getValue('name') || grUser.getValue('user_name') || '',
            }
        }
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
        if (!messageText && validatedPhoto) {
            messageText = 'Found item photo sent via WhatsApp'
        }

        if (!messageText) {
            response.setStatus(400)
            response.setBody({ error: 'No message text provided in request' })
            return
        }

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

        var lowerText = messageText.toLowerCase()
        var bodyWithoutGreeting = lowerText.replace(/lost\s*(&|and)\s*found\s*(desk)?/gi, '')

        // Detect Lost vs Found
        var isFound = bodyWithoutGreeting.indexOf('found') !== -1 || bodyWithoutGreeting.indexOf('dropped at') !== -1
        var isLost = !isFound && (
            bodyWithoutGreeting.indexOf('lost') !== -1 ||
            bodyWithoutGreeting.indexOf('missing') !== -1 ||
            bodyWithoutGreeting.indexOf('misplaced') !== -1 ||
            bodyWithoutGreeting.indexOf('forgot') !== -1
        )

        // Parse structured template fields if message came from portal WhatsApp template (supports -, •, *, or bare line)
        var parsedItemMatch = messageText.match(/^(?:[-•*]\s*)?Item:\s*(.+)$/im)
        var parsedDropMatch = messageText.match(/^(?:[-•*]\s*)?Dropped at:\s*(.+)$/im)
        var parsedNoteMatch = messageText.match(/^(?:[-•*]\s*)?Note:\s*(.+)$/im)

        // Detect Category
        var category = 'other'
        var catTarget = (parsedItemMatch ? parsedItemMatch[1] : messageText).toLowerCase()
        if (catTarget.indexOf('id') !== -1 || catTarget.indexOf('card') !== -1 || catTarget.indexOf('hall ticket') !== -1) {
            category = 'id_card'
        } else if (catTarget.indexOf('laptop') !== -1 || catTarget.indexOf('macbook') !== -1 || catTarget.indexOf('dell') !== -1 || catTarget.indexOf('hp') !== -1) {
            category = 'laptop'
        } else if (catTarget.indexOf('phone') !== -1 || catTarget.indexOf('mobile') !== -1 || catTarget.indexOf('iphone') !== -1) {
            category = 'phone'
        } else if (catTarget.indexOf('key') !== -1) {
            category = 'keys'
        } else if (catTarget.indexOf('wallet') !== -1 || catTarget.indexOf('purse') !== -1) {
            category = 'wallet'
        } else if (catTarget.indexOf('book') !== -1 || catTarget.indexOf('notes') !== -1) {
            category = 'book'
        } else if (catTarget.indexOf('bag') !== -1 || catTarget.indexOf('backpack') !== -1) {
            category = 'bag'
        } else if (catTarget.indexOf('watch') !== -1 || catTarget.indexOf('earbuds') !== -1 || catTarget.indexOf('airpods') !== -1 || catTarget.indexOf('charger') !== -1) {
            category = 'accessory'
        }

        // Build clean Item Title
        var itemTitle = ''
        if (parsedItemMatch && parsedItemMatch[1]) {
            itemTitle = parsedItemMatch[1].trim()
            if (parsedNoteMatch && parsedNoteMatch[1]) {
                itemTitle += ' (' + parsedNoteMatch[1].trim().substring(0, 40) + ')'
            }
        } else {
            var lines = messageText.split('\n')
            for (var i = 0; i < lines.length; i++) {
                var cleanLine = lines[i].trim()
                if (cleanLine && cleanLine.toLowerCase().indexOf('hi campus lost') !== 0) {
                    itemTitle = cleanLine.substring(0, 80)
                    break
                }
            }
        }
        if (!itemTitle || itemTitle.length < 4) {
            itemTitle = (isLost ? 'Lost ' : 'Found ') + category.replace('_', ' ')
        }

        var dropDesk = (parsedDropMatch && parsedDropMatch[1]) ? parsedDropMatch[1].trim() : 'Campus Security Desk'
        var matchedLocation = findLocationFromText(messageText)
        var matchedLocationId = matchedLocation.sysId
        var matchedLocationName = matchedLocation.name || dropDesk || 'Campus'
        var matchedUser = findUserByPhone(senderPhone)
        var cleanDigitsPhone = senderPhone.replace(/[^0-9]/g, '')
        var waIdTag = msgId ? '\n[WA_ID:' + msgId + ']' : ''
        var waPhoneTag = cleanDigitsPhone ? '\n[WA_PHONE:' + cleanDigitsPhone + ']' : ''
        var createdNumber = ''
        var categoryDisplay = category.replace('_', ' ')
        categoryDisplay = categoryDisplay.charAt(0).toUpperCase() + categoryDisplay.slice(1)
        var replyMessage = ''
        var replySentBySn = false
        var photoAttached = false
        var portalUrl = 'https://dev502183.service-now.com/lost_found'

        if (isLost) {
            var grLost = new GlideRecord('x_2334487_lost_and_lost_item')
            grLost.initialize()
            grLost.setValue('item_title', itemTitle)
            grLost.setValue('category', category)
            if (matchedLocationId) grLost.setValue('last_seen_location', matchedLocationId)
            if (matchedUser.sysId) grLost.setValue('reporter', matchedUser.sysId)
            grLost.setValue('description', 'Reported via WhatsApp from ' + senderName + ' (' + senderPhone + ')\nFull Message:\n' + messageText + waIdTag + waPhoneTag)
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
                'Status: Open (AI matching active)\n\n' +
                'Track online: ' + portalUrl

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
            grFound.setValue('description', 'Received via WhatsApp from ' + senderName + ' (' + senderPhone + ')\nFull Message:\n' + messageText + waIdTag + waPhoneTag)
            grFound.setValue('storage_location', dropDesk)
            grFound.setValue('state', 'stored')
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
                'Desk Custody: ' + dropDesk + '\n' +
                (photoAttached ? 'Photo: Attached\n' : '') +
                'Status: Stored\n\n' +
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
