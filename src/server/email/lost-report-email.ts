import { detectWhatsAppCategory } from '../integrations/whatsapp-webhook-handler.ts'

var SUBJECT_PREFIX = /^\s*lost\s*:\s*/i

/**
 * Inbound email action "Lost: <item>". The subject after the prefix becomes the item title and the body the
 * description; the category uses the same whole-word rules as WhatsApp. The sender must be a known user,
 * which the action's required role already guarantees, so the report always has a reporter to email back.
 */
export function createLostReportFromEmail(current: any, _event: any, email: any, logger: any, _classifier: any): void {
    var title = String(email.subject || '').replace(SUBJECT_PREFIX, '').trim().substring(0, 200)
    var reporter = String(email.from_sys_id || '')
    if (!title || !reporter) {
        logger.log('Lost report email skipped: empty item name or unknown sender')
        return
    }
    var body = String(email.body_text || '').trim()
    // The subject names the item; the body only decides when the subject alone is unclear
    var category = detectWhatsAppCategory(title)
    if (category === 'other') category = detectWhatsAppCategory(body)
    current.setValue('item_title', title)
    current.setValue('category', category)
    current.setValue('description', body.substring(0, 4000))
    current.setValue('reporter', reporter)
    current.setValue('state', 'open')
    current.insert()
    logger.log('Lost report ' + current.getValue('number') + ' created from email')
}
