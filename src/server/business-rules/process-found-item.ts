import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'
import { factsUnchanged, scoreFoundAgainstOpenLost } from './scoring-engine.ts'

/**
 * After insert on Found Item:
 * 1. Add Custody Log entries (Received, plus Stored if storage location is set)
 * 2. Score against all Open Lost Items of the same category
 */
export function processFoundItemOnInsert(current: any, _previous: any): void {
    var foundSysId = current.getUniqueValue()
    var now = new GlideDateTime()
    var insertState = String(current.getValue('state') || '')

    // Finder-reported items are not in desk custody yet: score them, but write custody only when the desk confirms (LF-07)
    if (insertState === 'pending_dropoff') {
        scoreFoundAgainstOpenLost(current)
        return
    }

    // --- Custody Log: Received ---
    var logReceived = new GlideRecord('x_2334487_lost_and_custody_log')
    logReceived.initialize()
    logReceived.setValue('found_item', foundSysId)
    logReceived.setValue('event', 'received')
    logReceived.setValue('handled_by', gs.getUserID())
    logReceived.setValue('timestamp', now)
    logReceived.setValue('notes', 'Item received and logged')
    logReceived.insert()

    // --- Custody Log: Stored (if storage location is set) ---
    var storageLoc = current.getValue('storage_location')
    if (storageLoc) {
        var logStored = new GlideRecord('x_2334487_lost_and_custody_log')
        logStored.initialize()
        logStored.setValue('found_item', foundSysId)
        logStored.setValue('event', 'stored')
        logStored.setValue('handled_by', gs.getUserID())
        logStored.setValue('timestamp', now)
        logStored.setValue('notes', 'Stored at: ' + storageLoc)
        logStored.insert()
    }

    if (insertState === 'stored') {
        scoreFoundAgainstOpenLost(current)
    }
}

/**
 * After update on Found Item when state changes from Awaiting drop-off to Stored:
 * the desk has physically received the item, so start the custody chain with the desk user as handler (LF-07).
 */
export function onFoundItemDeskIntake(current: any, previous: any): void {
    if (!previous || String(previous.getValue('state') || '') !== 'pending_dropoff') return
    if (String(current.getValue('state') || '') !== 'stored') return

    var foundSysId = current.getUniqueValue()
    var now = new GlideDateTime()

    var logReceived = new GlideRecord('x_2334487_lost_and_custody_log')
    logReceived.initialize()
    logReceived.setValue('found_item', foundSysId)
    logReceived.setValue('event', 'received')
    logReceived.setValue('handled_by', gs.getUserID())
    logReceived.setValue('timestamp', now)
    logReceived.setValue('notes', 'Received at desk from finder')
    logReceived.insert()

    var storageLoc = current.getValue('storage_location')
    if (storageLoc) {
        var logStored = new GlideRecord('x_2334487_lost_and_custody_log')
        logStored.initialize()
        logStored.setValue('found_item', foundSysId)
        logStored.setValue('event', 'stored')
        logStored.setValue('handled_by', gs.getUserID())
        logStored.setValue('timestamp', now)
        logStored.setValue('notes', ('Stored at: ' + storageLoc).substring(0, 254))
        logStored.insert()
    }
}

/**
 * After update on Found Item: re-score against Open Lost Items when matching attributes change.
 * When only the photo description changed, the AI Agent's opinion is kept.
 */
export function rescoreFoundItemOnUpdate(current: any, previous: any): void {
    var st = String(current.getValue('state') || '')
    if (st !== 'stored' && st !== 'pending_dropoff') return
    scoreFoundAgainstOpenLost(current, factsUnchanged(current, previous, ['category', 'brand', 'colour', 'found_location', 'found_date']))
}
