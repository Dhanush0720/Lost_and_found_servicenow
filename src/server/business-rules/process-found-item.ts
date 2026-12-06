import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide'
import { scoreFoundAgainstOpenLost } from './scoring-engine.ts'

/**
 * After insert on Found Item:
 * 1. Add Custody Log entries (Received, plus Stored if storage location is set)
 * 2. Score against all Open Lost Items of the same category
 */
export function processFoundItemOnInsert(current: any, _previous: any): void {
    var foundSysId = current.getUniqueValue()
    var now = new GlideDateTime()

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

    if (String(current.getValue('state') || '') === 'stored') {
        scoreFoundAgainstOpenLost(current)
    }
}

/**
 * After update on Found Item: re-score against Open Lost Items when matching attributes change.
 */
export function rescoreFoundItemOnUpdate(current: any, _previous: any): void {
    if (String(current.getValue('state') || '') !== 'stored') return
    scoreFoundAgainstOpenLost(current)
}
